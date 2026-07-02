# HealthWize Research Backend Blueprint

HealthWize should use a backend service for real research retrieval. The mobile app should not directly crawl the web or hold API keys.

## Retrieval Sources

- PubMed / NCBI E-utilities for biomedical literature.
- OpenAlex for broad scholarly metadata and cross-disciplinary coverage.
- Semantic Scholar for citation graph, abstracts, related papers, and influence signals.
- Europe PMC for life-science and open-access full text.
- Trusted web sources: MedlinePlus, CDC, NIH institutes, WHO, NHS, FDA, specialty societies, academic medical centers, and major health systems.

## Pipeline

1. Normalize the user issue, intent, health profile, and medications.
2. Query scholarly APIs and trusted web search indexes.
3. Filter out low-quality pages, forums, marketing pages, unsupported supplement claims, and unverified blog content.
4. Rank by evidence type: guidelines, systematic reviews, meta-analyses, clinical trials, reviews, recent high-quality studies.
5. Extract source metadata: title, URL, publisher, date, authors, DOI/PMID/PMCID when available.
6. Summarize with citations and clear source counts.
7. Run safety checks for red flags, medication interactions, pregnancy, age, allergies, kidney/liver disease, and emergency symptoms.
8. Return structured cards to the app with source counts and citations.

## App Response Shape

```ts
type ResearchResult = {
  query: string;
  retrievedAt: string;
  totalSources: number;
  sourceBreakdown: Record<string, number>;
  citations: Array<{
    title: string;
    url: string;
    source: string;
    publishedAt?: string;
    doi?: string;
    pmid?: string;
  }>;
  recommendations: Array<{
    title: string;
    summary: string;
    evidenceLevel: 'guideline' | 'meta-analysis' | 'trial' | 'review' | 'observational' | 'education';
    sourceCount: number;
    safetyNotes: string[];
  }>;
};
```

## Product Rule

The app can search broadly, but health content should be presented from ranked trusted sources. Random web pages may help discovery, but they should not be treated as equal evidence.
