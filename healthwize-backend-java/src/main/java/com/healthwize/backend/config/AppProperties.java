package com.healthwize.backend.config;

import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "healthwize")
public record AppProperties(Jwt jwt, Cors cors, Supabase supabase) {
  public record Jwt(String secret, long expirationMinutes) {}

  public record Cors(List<String> allowedOrigins) {}

  public record Supabase(
      boolean enabled,
      String url,
      String anonKey,
      String serviceRoleKey,
      String jwtSecret) {}
}
