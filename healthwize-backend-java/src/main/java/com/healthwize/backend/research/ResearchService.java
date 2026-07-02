package com.healthwize.backend.research;

import com.healthwize.backend.auth.AuthService;
import com.healthwize.backend.auth.UserEntity;
import com.healthwize.backend.research.PublicResearchClient.ResearchCandidate;
import com.healthwize.backend.research.ResearchDtos.ResearchSearchRequest;
import com.healthwize.backend.research.ResearchDtos.ResearchSearchResponse;
import com.healthwize.backend.research.ResearchDtos.ResearchResultResponse;
import com.healthwize.backend.tab.HealthTabEntity;
import com.healthwize.backend.tab.HealthTabRepository;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ResearchService {
  private static final List<String> DEFAULT_SOURCES = List.of("pubmed", "openalex", "semantic-scholar", "europe-pmc");

  private final AuthService authService;
  private final HealthTabRepository tabs;
  private final ResearchQueryRepository queries;
  private final ResearchResultRepository results;
  private final PublicResearchClient publicResearchClient;

  public ResearchService(
      AuthService authService,
      HealthTabRepository tabs,
      ResearchQueryRepository queries,
      ResearchResultRepository results,
      PublicResearchClient publicResearchClient) {
    this.authService = authService;
    this.tabs = tabs;
    this.queries = queries;
    this.results = results;
    this.publicResearchClient = publicResearchClient;
  }

  @Transactional
  public ResearchSearchResponse search(String email, ResearchSearchRequest request) {
    UserEntity user = authService.currentUser(email);
    HealthTabEntity tab = request.tabId() == null
        ? null
        : tabs.findByIdAndUser(request.tabId(), user).orElseThrow(() -> new IllegalArgumentException("Tab not found."));

    int perSourceLimit = Math.max(1, Math.min(request.limit() <= 0 ? 5 : request.limit(), 10));
    List<String> sources = request.sources() == null || request.sources().isEmpty() ? DEFAULT_SOURCES : request.sources();
    List<ResearchCandidate> candidates = new ArrayList<>();
    List<String> warnings = new ArrayList<>();

    for (String source : sources) {
      try {
        candidates.addAll(publicResearchClient.searchSource(source, request.issue(), perSourceLimit));
      } catch (Exception error) {
        warnings.add(source + " could not be reached: " + error.getMessage());
      }
    }

    List<ResearchCandidate> ranked = candidates.stream()
        .sorted(Comparator.comparingDouble(ResearchCandidate::score).reversed())
        .limit(Math.max(5, perSourceLimit * 2L))
        .toList();

    ResearchQueryEntity query = new ResearchQueryEntity();
    query.setUser(user);
    query.setHealthTab(tab);
    query.setIssue(request.issue().trim());
    query.setIntent(request.intent() == null || request.intent().isBlank() ? "learn" : request.intent().trim());
    query.setSourceCount(ranked.size());
    ResearchQueryEntity savedQuery = queries.save(query);

    List<ResearchResultEntity> savedResults = ranked.stream().map(candidate -> {
      ResearchResultEntity result = new ResearchResultEntity();
      result.setQuery(savedQuery);
      result.setSourceName(candidate.sourceName());
      result.setTitle(candidate.title());
      result.setUrl(candidate.url());
      result.setSummary(candidate.summary());
      result.setEvidenceType(candidate.evidenceType());
      result.setPublishedDate(candidate.publishedDate());
      result.setScore(candidate.score());
      return result;
    }).map(results::save).toList();

    return new ResearchSearchResponse(
        savedQuery.getId(),
        savedQuery.getIssue(),
        savedQuery.getIntent(),
        savedResults.size(),
        savedQuery.getCreatedAt(),
        savedResults.stream().map(ResearchResultResponse::from).toList(),
        warnings);
  }
}
