package com.healthwize.backend.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;
import java.util.UUID;

public final class AuthDtos {
  private AuthDtos() {}

  public record RegisterRequest(
      @NotBlank String name,
      @Email @NotBlank String email,
      @Size(min = 8, message = "Password must be at least 8 characters") String password,
      List<String> focusKeys) {}

  public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}

  public record UserResponse(UUID id, String name, String email, String provider, List<String> focusKeys) {
    public static UserResponse from(UserEntity user) {
      return new UserResponse(user.getId(), user.getName(), user.getEmail(), user.getProvider(), user.getFocusKeys());
    }
  }

  public record AuthResponse(String token, UserResponse user) {}
}
