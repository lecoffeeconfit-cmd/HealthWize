package com.healthwize.backend.research;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.util.UUID;

@Entity
@Table(name = "research_results")
public class ResearchResultEntity {
  @Id
  private UUID id = UUID.randomUUID();

  @ManyToOne
  @JoinColumn(name = "query_id", nullable = false)
  private ResearchQueryEntity query;

  @Column(name = "source_name", nullable = false)
  private String sourceName;

  @Column(columnDefinition = "TEXT", nullable = false)
  private String title;

  @Column(columnDefinition = "TEXT")
  private String url;

  @Column(columnDefinition = "TEXT")
  private String summary;

  @Column(name = "evidence_type")
  private String evidenceType;

  @Column(name = "published_date")
  private String publishedDate;

  @Column(nullable = false)
  private double score;

  public UUID getId() {
    return id;
  }

  public ResearchQueryEntity getQuery() {
    return query;
  }

  public void setQuery(ResearchQueryEntity query) {
    this.query = query;
  }

  public String getSourceName() {
    return sourceName;
  }

  public void setSourceName(String sourceName) {
    this.sourceName = sourceName;
  }

  public String getTitle() {
    return title;
  }

  public void setTitle(String title) {
    this.title = title;
  }

  public String getUrl() {
    return url;
  }

  public void setUrl(String url) {
    this.url = url;
  }

  public String getSummary() {
    return summary;
  }

  public void setSummary(String summary) {
    this.summary = summary;
  }

  public String getEvidenceType() {
    return evidenceType;
  }

  public void setEvidenceType(String evidenceType) {
    this.evidenceType = evidenceType;
  }

  public String getPublishedDate() {
    return publishedDate;
  }

  public void setPublishedDate(String publishedDate) {
    this.publishedDate = publishedDate;
  }

  public double getScore() {
    return score;
  }

  public void setScore(double score) {
    this.score = score;
  }
}
