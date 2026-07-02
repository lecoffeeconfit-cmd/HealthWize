package com.healthwize.backend.tab;

import jakarta.validation.constraints.NotBlank;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

public final class TabDtos {
  private TabDtos() {}

  public record TabRequest(
      @NotBlank String issue,
      @NotBlank String intent,
      @NotBlank String intensity,
      List<String> researchSources,
      List<String> evidenceFilters) {}

  public record TabResponse(
      UUID id,
      String label,
      String issue,
      String intent,
      String intensity,
      List<String> researchSources,
      List<String> evidenceFilters,
      Instant createdAt) {
    public static TabResponse from(HealthTabEntity tab) {
      return new TabResponse(
          tab.getId(),
          tab.getLabel(),
          tab.getIssue(),
          tab.getIntent(),
          tab.getIntensity(),
          split(tab.getResearchSources()),
          split(tab.getEvidenceFilters()),
          tab.getCreatedAt());
    }
  }

  static String join(List<String> values) {
    if (values == null || values.isEmpty()) {
      return "";
    }
    return String.join(",", values.stream().map(String::trim).filter(value -> !value.isBlank()).toList());
  }

  private static List<String> split(String value) {
    if (value == null || value.isBlank()) {
      return List.of();
    }
    return Arrays.stream(value.split(",")).map(String::trim).filter(item -> !item.isBlank()).toList();
  }
}
