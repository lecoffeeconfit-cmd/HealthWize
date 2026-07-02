package com.healthwize.backend.research;

import jakarta.validation.constraints.NotBlank;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public final class ResearchDtos {
  private ResearchDtos() {}

  public record ResearchSearchRequest(
      UUID tabId,
      @NotBlank String issue,
      String intent,
      List<String> sources,
      List<String> evidenceFilters,
      int limit) {}

  public record ResearchResultResponse(
      UUID id,
      String sourceName,
      String title,
      String url,
      String summary,
      String evidenceType,
      String publishedDate,
      double score) {
    public static ResearchResultResponse from(ResearchResultEntity result) {
      return new ResearchResultResponse(
          result.getId(),
          result.getSourceName(),
          result.getTitle(),
          result.getUrl(),
          result.getSummary(),
          result.getEvidenceType(),
          result.getPublishedDate(),
          result.getScore());
    }
  }

  public record ResearchSearchResponse(
      UUID queryId,
      String issue,
      String intent,
      int sourceCount,
      Instant createdAt,
      List<ResearchResultResponse> results,
      List<String> warnings) {}
}
