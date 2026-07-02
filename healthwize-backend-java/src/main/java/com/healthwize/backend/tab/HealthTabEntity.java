package com.healthwize.backend.tab;

import com.healthwize.backend.auth.UserEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "health_tabs")
public class HealthTabEntity {
  @Id
  private UUID id = UUID.randomUUID();

  @ManyToOne
  @JoinColumn(name = "user_id", nullable = false)
  private UserEntity user;

  @Column(nullable = false)
  private String label;

  @Column(columnDefinition = "TEXT", nullable = false)
  private String issue;

  @Column(nullable = false)
  private String intent;

  @Column(nullable = false)
  private String intensity;

  @Column(name = "research_sources", columnDefinition = "TEXT", nullable = false)
  private String researchSources;

  @Column(name = "evidence_filters", columnDefinition = "TEXT", nullable = false)
  private String evidenceFilters;

  @Column(name = "created_at", nullable = false)
  private Instant createdAt = Instant.now();

  public UUID getId() {
    return id;
  }

  public UserEntity getUser() {
    return user;
  }

  public void setUser(UserEntity user) {
    this.user = user;
  }

  public String getLabel() {
    return label;
  }

  public void setLabel(String label) {
    this.label = label;
  }

  public String getIssue() {
    return issue;
  }

  public void setIssue(String issue) {
    this.issue = issue;
  }

  public String getIntent() {
    return intent;
  }

  public void setIntent(String intent) {
    this.intent = intent;
  }

  public String getIntensity() {
    return intensity;
  }

  public void setIntensity(String intensity) {
    this.intensity = intensity;
  }

  public String getResearchSources() {
    return researchSources;
  }

  public void setResearchSources(String researchSources) {
    this.researchSources = researchSources;
  }

  public String getEvidenceFilters() {
    return evidenceFilters;
  }

  public void setEvidenceFilters(String evidenceFilters) {
    this.evidenceFilters = evidenceFilters;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }
}
