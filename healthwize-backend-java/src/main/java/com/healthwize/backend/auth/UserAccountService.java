package com.healthwize.backend.auth;

import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserAccountService {
  private static final List<String> DEFAULT_FOCUS_KEYS = List.of("colon", "heart", "mental-anxiety");

  private final UserRepository users;

  public UserAccountService(UserRepository users) {
    this.users = users;
  }

  public UserEntity currentUser(String email) {
    return users.findByEmailIgnoreCase(email).orElseThrow(() -> new IllegalArgumentException("User not found."));
  }

  @Transactional
  public UserEntity syncSupabaseUser(JwtService.TokenClaims claims) {
    return upsertSupabaseUser(
        claims.userId(),
        claims.email(),
        claims.name(),
        claims.provider(),
        claims.focusKeys());
  }

  @Transactional
  public UserEntity upsertSupabaseUser(
      UUID userId,
      String email,
      String name,
      String provider,
      List<String> focusKeys) {
    if (userId == null) {
      throw new IllegalArgumentException("Supabase token did not include a user id.");
    }
    UserEntity user = users.findById(userId)
        .or(() -> users.findByEmailIgnoreCase(email))
        .orElseGet(UserEntity::new);
    user.setId(userId);
    user.setEmail(email.trim().toLowerCase());
    user.setName(name == null || name.isBlank() ? email : name.trim());
    user.setProvider(normalizeProvider(provider));
    user.setPasswordHash(null);
    if (focusKeys != null && !focusKeys.isEmpty()) {
      user.setFocusKeys(focusKeys);
    } else if (user.getFocusKeys().isEmpty()) {
      user.setFocusKeys(DEFAULT_FOCUS_KEYS);
    }
    return users.save(user);
  }

  public List<String> defaultFocusKeys() {
    return DEFAULT_FOCUS_KEYS;
  }

  private String normalizeProvider(String provider) {
    if (provider == null || provider.isBlank()) {
      return "Email";
    }
    return switch (provider.trim().toLowerCase()) {
      case "google", "google_oidc" -> "Google";
      case "apple" -> "Apple";
      default -> "Email";
    };
  }
}
