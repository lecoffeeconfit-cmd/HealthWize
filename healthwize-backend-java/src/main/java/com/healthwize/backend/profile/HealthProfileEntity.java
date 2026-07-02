package com.healthwize.backend.profile;

import com.healthwize.backend.auth.UserEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "health_profiles")
public class HealthProfileEntity {
  @Id
  private UUID id = UUID.randomUUID();

  @OneToOne
  @JoinColumn(name = "user_id", nullable = false)
  private UserEntity user;

  private String age = "";
  private String sex = "";
  private String height = "";
  private String weight = "";

  @Column(name = "blood_type")
  private String bloodType = "";

  @Column(columnDefinition = "TEXT")
  private String allergies = "";

  @Column(columnDefinition = "TEXT")
  private String medications = "";

  @Column(name = "family_history", columnDefinition = "TEXT")
  private String familyHistory = "";

  private boolean diabetes;

  @Column(name = "high_blood_pressure")
  private boolean highBloodPressure;

  @Column(name = "high_cholesterol")
  private boolean highCholesterol;

  private boolean asthma;

  @Column(name = "kidney_disease")
  private boolean kidneyDisease;

  @Column(name = "heart_disease")
  private boolean heartDisease;

  @Column(name = "other_conditions", columnDefinition = "TEXT")
  private String otherConditions = "";

  @Column(name = "lifestyle_notes", columnDefinition = "TEXT")
  private String lifestyleNotes = "";

  @Column(name = "natural_language_notes", columnDefinition = "TEXT")
  private String naturalLanguageNotes = "";

  @Column(name = "updated_at")
  private Instant updatedAt = Instant.now();

  public UUID getId() {
    return id;
  }

  public UserEntity getUser() {
    return user;
  }

  public void setUser(UserEntity user) {
    this.user = user;
  }

  public String getAge() {
    return age;
  }

  public void setAge(String age) {
    this.age = age;
  }

  public String getSex() {
    return sex;
  }

  public void setSex(String sex) {
    this.sex = sex;
  }

  public String getHeight() {
    return height;
  }

  public void setHeight(String height) {
    this.height = height;
  }

  public String getWeight() {
    return weight;
  }

  public void setWeight(String weight) {
    this.weight = weight;
  }

  public String getBloodType() {
    return bloodType;
  }

  public void setBloodType(String bloodType) {
    this.bloodType = bloodType;
  }

  public String getAllergies() {
    return allergies;
  }

  public void setAllergies(String allergies) {
    this.allergies = allergies;
  }

  public String getMedications() {
    return medications;
  }

  public void setMedications(String medications) {
    this.medications = medications;
  }

  public String getFamilyHistory() {
    return familyHistory;
  }

  public void setFamilyHistory(String familyHistory) {
    this.familyHistory = familyHistory;
  }

  public boolean isDiabetes() {
    return diabetes;
  }

  public void setDiabetes(boolean diabetes) {
    this.diabetes = diabetes;
  }

  public boolean isHighBloodPressure() {
    return highBloodPressure;
  }

  public void setHighBloodPressure(boolean highBloodPressure) {
    this.highBloodPressure = highBloodPressure;
  }

  public boolean isHighCholesterol() {
    return highCholesterol;
  }

  public void setHighCholesterol(boolean highCholesterol) {
    this.highCholesterol = highCholesterol;
  }

  public boolean isAsthma() {
    return asthma;
  }

  public void setAsthma(boolean asthma) {
    this.asthma = asthma;
  }

  public boolean isKidneyDisease() {
    return kidneyDisease;
  }

  public void setKidneyDisease(boolean kidneyDisease) {
    this.kidneyDisease = kidneyDisease;
  }

  public boolean isHeartDisease() {
    return heartDisease;
  }

  public void setHeartDisease(boolean heartDisease) {
    this.heartDisease = heartDisease;
  }

  public String getOtherConditions() {
    return otherConditions;
  }

  public void setOtherConditions(String otherConditions) {
    this.otherConditions = otherConditions;
  }

  public String getLifestyleNotes() {
    return lifestyleNotes;
  }

  public void setLifestyleNotes(String lifestyleNotes) {
    this.lifestyleNotes = lifestyleNotes;
  }

  public String getNaturalLanguageNotes() {
    return naturalLanguageNotes;
  }

  public void setNaturalLanguageNotes(String naturalLanguageNotes) {
    this.naturalLanguageNotes = naturalLanguageNotes;
  }

  public Instant getUpdatedAt() {
    return updatedAt;
  }

  public void setUpdatedAt(Instant updatedAt) {
    this.updatedAt = updatedAt;
  }
}
