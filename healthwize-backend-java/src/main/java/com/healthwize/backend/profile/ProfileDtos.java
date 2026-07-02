package com.healthwize.backend.profile;

import java.time.Instant;

public final class ProfileDtos {
  private ProfileDtos() {}

  public record ProfileRequest(
      String age,
      String sex,
      String height,
      String weight,
      String bloodType,
      String allergies,
      String medications,
      String familyHistory,
      boolean diabetes,
      boolean highBloodPressure,
      boolean highCholesterol,
      boolean asthma,
      boolean kidneyDisease,
      boolean heartDisease,
      String otherConditions,
      String lifestyleNotes,
      String naturalLanguageNotes) {}

  public record ProfileResponse(
      String age,
      String sex,
      String height,
      String weight,
      String bloodType,
      String allergies,
      String medications,
      String familyHistory,
      boolean diabetes,
      boolean highBloodPressure,
      boolean highCholesterol,
      boolean asthma,
      boolean kidneyDisease,
      boolean heartDisease,
      String otherConditions,
      String lifestyleNotes,
      String naturalLanguageNotes,
      Instant updatedAt) {
    public static ProfileResponse from(HealthProfileEntity profile) {
      return new ProfileResponse(
          profile.getAge(),
          profile.getSex(),
          profile.getHeight(),
          profile.getWeight(),
          profile.getBloodType(),
          profile.getAllergies(),
          profile.getMedications(),
          profile.getFamilyHistory(),
          profile.isDiabetes(),
          profile.isHighBloodPressure(),
          profile.isHighCholesterol(),
          profile.isAsthma(),
          profile.isKidneyDisease(),
          profile.isHeartDisease(),
          profile.getOtherConditions(),
          profile.getLifestyleNotes(),
          profile.getNaturalLanguageNotes(),
          profile.getUpdatedAt());
    }
  }
}
