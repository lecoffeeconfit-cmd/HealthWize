package com.healthwize.backend.research;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class PublicResearchClient {
  private final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(8)).build();
  private final ObjectMapper mapper = new ObjectMapper();

  public List<ResearchCandidate> searchSource(String source, String issue, int limit) throws Exception {
    return switch (source) {
      case "pubmed" -> searchPubMed(issue, limit);
      case "openalex" -> searchOpenAlex(issue, limit);
      case "semantic-scholar" -> searchSemanticScholar(issue, limit);
      case "europe-pmc" -> searchEuropePmc(issue, limit);
      default -> trustedWebPlaceholder(source, issue);
    };
  }

  private List<ResearchCandidate> searchPubMed(String issue, int limit) throws Exception {
    String query = encode(issue + " prevention treatment review");
    String url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax="
        + limit + "&sort=relevance&term=" + query;
    JsonNode search = getJson(url);
    List<String> ids = new ArrayList<>();
    search.path("esearchresult").path("idlist").forEach(id -> ids.add(id.asText()));
    if (ids.isEmpty()) {
      return List.of();
    }

    String summaryUrl = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id="
        + String.join(",", ids);
    JsonNode summary = getJson(summaryUrl).path("result");
    List<ResearchCandidate> results = new ArrayList<>();
    for (String id : ids) {
      JsonNode item = summary.path(id);
      results.add(new ResearchCandidate(
          "PubMed",
          item.path("title").asText("PubMed record"),
          "https://pubmed.ncbi.nlm.nih.gov/" + id + "/",
          item.path("fulljournalname").asText("Biomedical literature record"),
          "journal article",
          item.path("pubdate").asText(""),
          0.96));
    }
    return results;
  }

  private List<ResearchCandidate> searchOpenAlex(String issue, int limit) throws Exception {
    String url = "https://api.openalex.org/works?search=" + encode(issue)
        + "&filter=type:article&sort=cited_by_count:desc&per-page=" + limit;
    JsonNode root = getJson(url);
    List<ResearchCandidate> results = new ArrayList<>();
    root.path("results").forEach(item -> results.add(new ResearchCandidate(
        "OpenAlex",
        item.path("title").asText("OpenAlex work"),
        item.path("doi").isMissingNode() || item.path("doi").isNull() ? item.path("id").asText("") : item.path("doi").asText(""),
        textFromAbstractIndex(item.path("abstract_inverted_index")),
        item.path("type").asText("article"),
        item.path("publication_year").asText(""),
        0.88 + Math.min(item.path("cited_by_count").asInt(0), 200) / 1000.0)));
    return results;
  }

  private List<ResearchCandidate> searchSemanticScholar(String issue, int limit) throws Exception {
    String url = "https://api.semanticscholar.org/graph/v1/paper/search?query=" + encode(issue)
        + "&limit=" + limit + "&fields=title,abstract,year,url,citationCount,publicationTypes";
    JsonNode root = getJson(url);
    List<ResearchCandidate> results = new ArrayList<>();
    root.path("data").forEach(item -> results.add(new ResearchCandidate(
        "Semantic Scholar",
        item.path("title").asText("Semantic Scholar paper"),
        item.path("url").asText(""),
        item.path("abstract").asText("Scholarly paper metadata"),
        item.path("publicationTypes").isArray() ? item.path("publicationTypes").toString() : "paper",
        item.path("year").asText(""),
        0.84 + Math.min(item.path("citationCount").asInt(0), 160) / 1000.0)));
    return results;
  }

  private List<ResearchCandidate> searchEuropePmc(String issue, int limit) throws Exception {
    String url = "https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&pageSize=" + limit
        + "&query=" + encode(issue);
    JsonNode root = getJson(url);
    List<ResearchCandidate> results = new ArrayList<>();
    root.path("resultList").path("result").forEach(item -> results.add(new ResearchCandidate(
        "Europe PMC",
        item.path("title").asText("Europe PMC article"),
        item.path("doi").asText("").isBlank()
            ? "https://europepmc.org/article/" + item.path("source").asText("MED") + "/" + item.path("id").asText("")
            : "https://doi.org/" + item.path("doi").asText(),
        item.path("journalTitle").asText("Biomedical literature record"),
        item.path("pubType").asText("article"),
        item.path("pubYear").asText(""),
        0.86)));
    return results;
  }

  private List<ResearchCandidate> trustedWebPlaceholder(String source, String issue) {
    String label = switch (source) {
      case "medlineplus" -> "MedlinePlus";
      case "cdc" -> "CDC";
      case "nih" -> "NIH";
      case "who-nhs" -> "WHO/NHS";
      case "academic-medical-centers" -> "Academic medical centers";
      case "specialty-societies" -> "Specialty societies";
      default -> source;
    };
    return List.of(new ResearchCandidate(
        label,
        label + " trusted web lookup for " + issue,
        "",
        "Production web search should use a search API with domain allowlists, medical safety filters, and cached citations.",
        "trusted web",
        "",
        0.62));
  }

  private JsonNode getJson(String url) throws Exception {
    HttpRequest request = HttpRequest.newBuilder(URI.create(url))
        .timeout(Duration.ofSeconds(12))
        .header("Accept", "application/json")
        .header("User-Agent", "HealthWize/0.1 contact@example.com")
        .GET()
        .build();
    HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() < 200 || response.statusCode() >= 300) {
      throw new IllegalStateException("HTTP " + response.statusCode());
    }
    return mapper.readTree(response.body());
  }

  private String encode(String value) {
    return URLEncoder.encode(value, StandardCharsets.UTF_8);
  }

  private String textFromAbstractIndex(JsonNode node) {
    if (node == null || !node.isObject()) {
      return "Scholarly article metadata";
    }
    return "Abstract available from OpenAlex metadata.";
  }

  public record ResearchCandidate(
      String sourceName,
      String title,
      String url,
      String summary,
      String evidenceType,
      String publishedDate,
      double score) {}
}
