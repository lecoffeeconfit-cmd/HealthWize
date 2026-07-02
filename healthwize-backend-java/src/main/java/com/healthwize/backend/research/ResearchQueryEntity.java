package com.healthwize.backend.research;

import com.healthwize.backend.auth.UserEntity;
import com.healthwize.backend.tab.HealthTabEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "research_queries")
public class ResearchQueryEntity {
  @Id
  private UUID id = UUID.randomUUID();

  @ManyToOne
  @JoinColumn(name = "user_id")
  private UserEntity user;

  @ManyToOne
  @JoinColumn(name = "health_tab_id")
  private HealthTabEntity healthTab;

  @Column(columnDefinition = "TEXT", nullable = false)
  private String issue;

  @Column(nullable = false)
  private String intent;

  @Column(name = "source_count", nullable = false)
  private int sourceCount;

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

  public HealthTabEntity getHealthTab() {
    return healthTab;
  }

  public void setHealthTab(HealthTabEntity healthTab) {
    this.healthTab = healthTab;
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

  public int getSourceCount() {
    return sourceCount;
  }

  public void setSourceCount(int sourceCount) {
    this.sourceCount = sourceCount;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }
}
