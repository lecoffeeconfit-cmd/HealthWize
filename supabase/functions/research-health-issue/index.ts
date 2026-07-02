type GoalIntent = "prevent" | "manage" | "learn";
type GoalIntensity = "light" | "steady" | "deep";

type ResearchRequest = {
  userId: string;
  healthTabId?: string;
  issue: string;
  intent: GoalIntent;
  intensity: GoalIntensity;
  researchSources: string[];
  evidenceFilters: string[];
  profile?: Record<string, unknown>;
};

type Citation = {
  title: string;
  url?: string;
  source: string;
  sourceType: "scholarly" | "trusted-web";
  publishedAt?: string;
  doi?: string;
  pmid?: string;
  pmcid?: string;
  abstract?: string;
  qualityScore: number;
};

type Recommendation = {
  title: string;
  category: "Food" | "Vitamin" | "Amino acid" | "Habit";
  summary: string;
  amount: string;
  bestForm: string;
  evidenceLevel: string;
  confidence: number;
  sourceCount: number;
  risks: string[];
  benefits: string[];
  avoidIf: string[];
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const uniqueByUrlOrTitle = (citations: Citation[]) => {
  const seen = new Set<string>();
  return citations.filter((citation) => {
    const key = (citation.url || citation.doi || citation.pmid || citation.title).toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const qualityScore = (title: string, source: string, publishedAt?: string) => {
  const text = `${title} ${source}`.toLowerCase();
  let score = 45;
  if (text.includes("guideline")) score += 25;
  if (text.includes("meta-analysis") || text.includes("systematic review")) score += 22;
  if (text.includes("randomized") || text.includes("clinical trial")) score += 18;
  if (text.includes("review")) score += 10;
  if (publishedAt && Number(publishedAt.slice(0, 4)) >= new Date().getFullYear() - 5) score += 8;
  return Math.min(100, score);
};

const pubMedSearch = async (query: string): Promise<Citation[]> => {
  const searchUrl =
    "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?" +
    new URLSearchParams({
      db: "pubmed",
      term: query,
      retmode: "json",
      retmax: "8",
      sort: "relevance",
    });
  const search = await fetch(searchUrl).then((response) => response.json());
  const ids = search?.esearchresult?.idlist || [];
  if (ids.length === 0) return [];

  const summaryUrl =
    "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?" +
    new URLSearchParams({ db: "pubmed", id: ids.join(","), retmode: "json" });
  const summary = await fetch(summaryUrl).then((response) => response.json());

  return ids
    .map((id: string) => summary?.result?.[id])
    .filter(Boolean)
    .map((item: Record<string, string>) => ({
      title: item.title || "Untitled PubMed record",
      url: `https://pubmed.ncbi.nlm.nih.gov/${item.uid}/`,
      source: "PubMed",
      sourceType: "scholarly" as const,
      publishedAt: item.pubdate,
      pmid: item.uid,
      qualityScore: qualityScore(item.title || "", "PubMed", item.pubdate),
    }));
};

const openAlexSearch = async (query: string): Promise<Citation[]> => {
  const url =
    "https://api.openalex.org/works?" +
    new URLSearchParams({
      search: query,
      per_page: "8",
      sort: "cited_by_count:desc",
      select: "id,doi,title,publication_year,primary_location,cited_by_count",
    });
  const data = await fetch(url).then((response) => response.json());
  return (data?.results || []).map((item: Record<string, any>) => ({
    title: item.title || "Untitled OpenAlex work",
    url: item.primary_location?.landing_page_url || item.id,
    source: "OpenAlex",
    sourceType: "scholarly" as const,
    publishedAt: item.publication_year ? String(item.publication_year) : undefined,
    doi: item.doi,
    qualityScore: Math.min(100, 45 + Math.min(25, Math.floor((item.cited_by_count || 0) / 20))),
  }));
};

const semanticScholarSearch = async (query: string): Promise<Citation[]> => {
  const url =
    "https://api.semanticscholar.org/graph/v1/paper/search?" +
    new URLSearchParams({
      query,
      limit: "8",
      fields: "title,url,abstract,year,citationCount,externalIds,publicationTypes",
    });
  const data = await fetch(url).then((response) => response.json());
  return (data?.data || []).map((item: Record<string, any>) => ({
    title: item.title || "Untitled Semantic Scholar paper",
    url: item.url,
    source: "Semantic Scholar",
    sourceType: "scholarly" as const,
    publishedAt: item.year ? String(item.year) : undefined,
    doi: item.externalIds?.DOI,
    pmid: item.externalIds?.PubMed,
    abstract: item.abstract,
    qualityScore: Math.min(100, 45 + Math.min(25, Math.floor((item.citationCount || 0) / 20))),
  }));
};

const europePmcSearch = async (query: string): Promise<Citation[]> => {
  const url =
    "https://www.ebi.ac.uk/europepmc/webservices/rest/search?" +
    new URLSearchParams({
      query,
      format: "json",
      pageSize: "8",
      sort: "CITED desc",
    });
  const data = await fetch(url).then((response) => response.json());
  return (data?.resultList?.result || []).map((item: Record<string, string>) => ({
    title: item.title || "Untitled Europe PMC record",
    url: item.pmid
      ? `https://europepmc.org/article/MED/${item.pmid}`
      : item.pmcid
        ? `https://europepmc.org/article/PMC/${item.pmcid}`
        : undefined,
    source: "Europe PMC",
    sourceType: "scholarly" as const,
    publishedAt: item.pubYear,
    doi: item.doi,
    pmid: item.pmid,
    pmcid: item.pmcid,
    abstract: item.abstractText,
    qualityScore: qualityScore(item.title || "", "Europe PMC", item.pubYear),
  }));
};

const trustedWebSearch = async (query: string, sourceKeys: string[]): Promise<Citation[]> => {
  const endpoint = Deno.env.get("TRUSTED_WEB_SEARCH_ENDPOINT");
  const apiKey = Deno.env.get("TRUSTED_WEB_SEARCH_API_KEY");
  if (!endpoint || !apiKey) return [];

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      query,
      sourceKeys,
      allowedDomains: [
        "medlineplus.gov",
        "cdc.gov",
        "nih.gov",
        "nhs.uk",
        "who.int",
        "fda.gov",
        "mayoclinic.org",
        "clevelandclinic.org",
      ],
      maxResults: 12,
    }),
  });

  if (!response.ok) return [];
  const data = await response.json();
  return (data.results || []).map((item: Record<string, string>) => ({
    title: item.title || "Trusted web result",
    url: item.url,
    source: item.source || "Trusted web",
    sourceType: "trusted-web" as const,
    publishedAt: item.publishedAt,
    abstract: item.snippet,
    qualityScore: qualityScore(item.title || "", item.source || "Trusted web", item.publishedAt),
  }));
};

const fallbackRecommendations = (citations: Citation[]): Recommendation[] => [
  {
    title: "Review the strongest current sources",
    category: "Habit",
    summary:
      "HealthWize found candidate sources. Review the highest-quality guidelines, reviews, and clinical studies before making medical decisions.",
    amount: "Start with the top 5-10 sources and bring questions to a clinician",
    bestForm: "Guidelines, systematic reviews, clinical trials, and trusted medical education pages",
    evidenceLevel: "education",
    confidence: citations.length > 0 ? 62 : 30,
    sourceCount: citations.length,
    risks: ["Sources may not apply to your medications, age, pregnancy status, or conditions"],
    benefits: ["Shows source counts", "Keeps citations together", "Improves clinician conversations"],
    avoidIf: ["Emergency symptoms or rapidly worsening symptoms"],
  },
];

const userIdFromJwt = (request: Request) => {
  const authorization = request.headers.get("authorization") || "";
  const token = authorization.replace(/^Bearer\s+/i, "");
  const [, payload] = token.split(".");
  if (!payload) return undefined;

  try {
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(normalized));
    return decoded.sub as string | undefined;
  } catch (_error) {
    return undefined;
  }
};

const summarize = async (
  request: ResearchRequest,
  citations: Citation[],
): Promise<Recommendation[]> => {
  const openAiKey = Deno.env.get("OPENAI_API_KEY");
  if (!openAiKey || citations.length === 0) {
    return fallbackRecommendations(citations);
  }

  const prompt = {
    issue: request.issue,
    intent: request.intent,
    intensity: request.intensity,
    profile: request.profile || {},
    citations: citations.slice(0, 20).map((citation) => ({
      title: citation.title,
      source: citation.source,
      publishedAt: citation.publishedAt,
      abstract: citation.abstract?.slice(0, 900),
    })),
  };

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openAiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: Deno.env.get("OPENAI_MODEL") || "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "Create wellness education recommendations from cited health sources. Do not diagnose, treat, or cure. Include safety notes and clinician escalation. Return strict JSON array.",
        },
        { role: "user", content: JSON.stringify(prompt) },
      ],
    }),
  });

  if (!response.ok) return fallbackRecommendations(citations);
  const data = await response.json();
  const text = data.output_text || "[]";
  try {
    return JSON.parse(text);
  } catch (_error) {
    return fallbackRecommendations(citations);
  }
};

const sourceCounts = (citations: Citation[]) =>
  citations.reduce<Record<string, number>>((counts, citation) => {
    counts[citation.source] = (counts[citation.source] || 0) + 1;
    return counts;
  }, {});

const persist = async (
  request: ResearchRequest,
  query: string,
  citations: Citation[],
  recommendations: Recommendation[],
) => {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) return undefined;

  const headers = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  };

  const runResponse = await fetch(`${supabaseUrl}/rest/v1/research_runs`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      user_id: request.userId,
      health_tab_id: request.healthTabId,
      query,
      status: "complete",
      source_counts: sourceCounts(citations),
      total_sources: citations.length,
      retrieved_at: new Date().toISOString(),
    }),
  });

  if (!runResponse.ok) return undefined;
  const [run] = await runResponse.json();
  const researchRunId = run?.id;
  if (!researchRunId) return undefined;

  if (citations.length > 0) {
    await fetch(`${supabaseUrl}/rest/v1/citations`, {
      method: "POST",
      headers,
      body: JSON.stringify(
        citations.map((citation) => ({
          user_id: request.userId,
          research_run_id: researchRunId,
          title: citation.title,
          url: citation.url,
          source: citation.source,
          source_type: citation.sourceType,
          published_at: citation.publishedAt,
          doi: citation.doi,
          pmid: citation.pmid,
          pmcid: citation.pmcid,
          abstract: citation.abstract,
          quality_score: citation.qualityScore,
        })),
      ),
    });
  }

  if (recommendations.length > 0) {
    await fetch(`${supabaseUrl}/rest/v1/recommendations`, {
      method: "POST",
      headers,
      body: JSON.stringify(
        recommendations.map((recommendation) => ({
          user_id: request.userId,
          health_tab_id: request.healthTabId,
          research_run_id: researchRunId,
          title: recommendation.title,
          category: recommendation.category,
          summary: recommendation.summary,
          amount: recommendation.amount,
          best_form: recommendation.bestForm,
          evidence_level: recommendation.evidenceLevel,
          confidence: recommendation.confidence,
          source_count: recommendation.sourceCount,
          risks: recommendation.risks,
          benefits: recommendation.benefits,
          avoid_if: recommendation.avoidIf,
        })),
      ),
    });
  }

  return researchRunId;
};

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const body = (await request.json()) as ResearchRequest;
    if (!body.userId || !body.issue || !body.intent || !body.intensity) {
      return json({ error: "Missing userId, issue, intent, or intensity" }, 400);
    }

    const authenticatedUserId = userIdFromJwt(request);
    if (authenticatedUserId && authenticatedUserId !== body.userId) {
      return json({ error: "User mismatch" }, 403);
    }

    const query = `${body.issue} ${body.intent} guidelines systematic review clinical trial`;
    const selected = new Set(body.researchSources || []);
    const scholarlyTasks: Promise<Citation[]>[] = [];

    if (selected.has("pubmed")) scholarlyTasks.push(pubMedSearch(query));
    if (selected.has("openalex")) scholarlyTasks.push(openAlexSearch(query));
    if (selected.has("semantic-scholar")) scholarlyTasks.push(semanticScholarSearch(query));
    if (selected.has("europe-pmc")) scholarlyTasks.push(europePmcSearch(query));

    const trustedWebKeys = [...selected].filter(
      (key) => !["pubmed", "openalex", "semantic-scholar", "europe-pmc"].includes(key),
    );
    if (trustedWebKeys.length > 0) scholarlyTasks.push(trustedWebSearch(query, trustedWebKeys));

    const settled = await Promise.allSettled(scholarlyTasks);
    const citations = uniqueByUrlOrTitle(
      settled
        .filter((result): result is PromiseFulfilledResult<Citation[]> => result.status === "fulfilled")
        .flatMap((result) => result.value)
        .sort((a, b) => b.qualityScore - a.qualityScore),
    ).slice(0, 40);

    const recommendations = await summarize(body, citations);
    const researchRunId = await persist(body, query, citations, recommendations);

    return json({
      query,
      researchRunId,
      retrievedAt: new Date().toISOString(),
      totalSources: citations.length,
      sourceBreakdown: sourceCounts(citations),
      citations,
      recommendations,
      warnings: [
        "HealthWize provides wellness education, not diagnosis or treatment.",
        "Review medical decisions with a qualified clinician.",
        "Seek urgent care for emergency or rapidly worsening symptoms.",
      ],
    });
  } catch (error) {
    console.error(error);
    return json({ error: "Research request failed" }, 500);
  }
});
