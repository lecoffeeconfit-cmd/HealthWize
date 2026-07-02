package com.healthwize.backend.profile;

import com.healthwize.backend.profile.ProfileDtos.ProfileRequest;
import com.healthwize.backend.profile.ProfileDtos.ProfileResponse;
import java.security.Principal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {
  private final ProfileService profileService;

  public ProfileController(ProfileService profileService) {
    this.profileService = profileService;
  }

  @GetMapping
  public ProfileResponse getProfile(Principal principal) {
    return profileService.getProfile(principal.getName());
  }

  @PutMapping
  public ProfileResponse saveProfile(Principal principal, @RequestBody ProfileRequest request) {
    return profileService.saveProfile(principal.getName(), request);
  }
}
