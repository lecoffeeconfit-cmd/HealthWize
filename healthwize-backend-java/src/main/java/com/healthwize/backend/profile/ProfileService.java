package com.healthwize.backend.profile;

import com.healthwize.backend.auth.AuthService;
import com.healthwize.backend.auth.UserEntity;
import com.healthwize.backend.profile.ProfileDtos.ProfileRequest;
import com.healthwize.backend.profile.ProfileDtos.ProfileResponse;
import java.time.Instant;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService {
  private final AuthService authService;
  private final HealthProfileRepository profiles;

  public ProfileService(AuthService authService, HealthProfileRepository profiles) {
    this.authService = authService;
    this.profiles = profiles;
  }

  public ProfileResponse getProfile(String email) {
    UserEntity user = authService.currentUser(email);
    HealthProfileEntity profile = profiles.findByUser(user).orElseGet(() -> blankProfile(user));
    return ProfileResponse.from(profile);
  }

  @Transactional
  public ProfileResponse saveProfile(String email, ProfileRequest request) {
    UserEntity user = authService.currentUser(email);
    HealthProfileEntity profile = profiles.findByUser(user).orElseGet(() -> blankProfile(user));

    profile.setAge(clean(request.age()));
    profile.setSex(clean(request.sex()));
    profile.setHeight(clean(request.height()));
    profile.setWeight(clean(request.weight()));
    profile.setBloodType(clean(request.bloodType()));
    profile.setAllergies(clean(request.allergies()));
    profile.setMedications(clean(request.medications()));
    profile.setFamilyHistory(clean(request.familyHistory()));
    profile.setDiabetes(request.diabetes());
    profile.setHighBloodPressure(request.highBloodPressure());
    profile.setHighCholesterol(request.highCholesterol());
    profile.setAsthma(request.asthma());
    profile.setKidneyDisease(request.kidneyDisease());
    profile.setHeartDisease(request.heartDisease());
    profile.setOtherConditions(clean(request.otherConditions()));
    profile.setLifestyleNotes(clean(request.lifestyleNotes()));
    profile.setNaturalLanguageNotes(clean(request.naturalLanguageNotes()));
    profile.setUpdatedAt(Instant.now());

    return ProfileResponse.from(profiles.save(profile));
  }

  private HealthProfileEntity blankProfile(UserEntity user) {
    HealthProfileEntity profile = new HealthProfileEntity();
    profile.setUser(user);
    return profiles.save(profile);
  }

  private String clean(String value) {
    return value == null ? "" : value.trim();
  }
}
