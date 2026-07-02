package com.healthwize.backend.auth;

import com.healthwize.backend.config.AppProperties;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.Date;
import java.util.UUID;
import javax.crypto.SecretKey;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class JwtService {
  private final AppProperties properties;
  private final SecretKey secretKey;
  private final SecretKey supabaseSecretKey;

  public JwtService(AppProperties properties) {
    this.properties = properties;
    this.secretKey = Keys.hmacShaKeyFor(properties.jwt().secret().getBytes(StandardCharsets.UTF_8));
    String supabaseSecret = properties.supabase() == null ? "" : properties.supabase().jwtSecret();
    this.supabaseSecretKey = StringUtils.hasText(supabaseSecret)
        ? Keys.hmacShaKeyFor(supabaseSecret.getBytes(StandardCharsets.UTF_8))
        : null;
  }

  public String createToken(UserEntity user) {
    Instant now = Instant.now();
    Instant expiresAt = now.plusSeconds(properties.jwt().expirationMinutes() * 60);

    return Jwts.builder()
        .subject(user.getEmail())
        .claim("userId", user.getId().toString())
        .issuedAt(Date.from(now))
        .expiration(Date.from(expiresAt))
        .signWith(secretKey)
        .compact();
  }

  public String extractEmail(String token) {
    return localClaims(token).getSubject();
  }

  public boolean isValid(String token, UserDetails userDetails) {
    return extractEmail(token).equalsIgnoreCase(userDetails.getUsername())
        && localClaims(token).getExpiration().after(new Date());
  }

  public TokenClaims verify(String token) {
    try {
      Claims claims = localClaims(token);
      return new TokenClaims(null, claims.getSubject(), claims.getSubject(), "Email", List.of(), false);
    } catch (JwtException | IllegalArgumentException ignored) {
      if (supabaseSecretKey == null) {
        throw ignored;
      }
    }

    Claims claims = Jwts.parser()
        .verifyWith(supabaseSecretKey)
        .build()
        .parseSignedClaims(token)
        .getPayload();
    String email = stringClaim(claims, "email");
    String subject = claims.getSubject();
    UUID userId = StringUtils.hasText(subject) ? UUID.fromString(subject) : null;
    Map<?, ?> metadata = claims.get("user_metadata", Map.class);
    String name = firstText(metadata, "name", "full_name", "display_name");
    if (!StringUtils.hasText(name)) {
      name = email;
    }
    return new TokenClaims(userId, email, name, stringClaim(claims, "app_metadata", "provider"), focusKeys(metadata), true);
  }

  private Claims localClaims(String token) {
    return Jwts.parser()
        .verifyWith(secretKey)
        .build()
        .parseSignedClaims(token)
        .getPayload();
  }

  private String stringClaim(Claims claims, String key) {
    Object value = claims.get(key);
    return value == null ? "" : String.valueOf(value);
  }

  private String stringClaim(Claims claims, String mapKey, String nestedKey) {
    Object mapValue = claims.get(mapKey);
    if (!(mapValue instanceof Map<?, ?> map)) {
      return "";
    }
    Object value = map.get(nestedKey);
    return value == null ? "" : String.valueOf(value);
  }

  private String firstText(Map<?, ?> map, String... keys) {
    if (map == null) {
      return "";
    }
    for (String key : keys) {
      Object value = map.get(key);
      if (value != null && StringUtils.hasText(String.valueOf(value))) {
        return String.valueOf(value);
      }
    }
    return "";
  }

  private List<String> focusKeys(Map<?, ?> metadata) {
    if (metadata == null || !(metadata.get("focusKeys") instanceof List<?> values)) {
      return List.of();
    }
    return values.stream().map(String::valueOf).toList();
  }

  public record TokenClaims(
      UUID userId,
      String email,
      String name,
      String provider,
      List<String> focusKeys,
      boolean supabaseManaged) {}
}
