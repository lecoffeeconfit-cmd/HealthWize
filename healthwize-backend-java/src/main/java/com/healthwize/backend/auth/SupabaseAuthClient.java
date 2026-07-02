package com.healthwize.backend.auth;

import com.healthwize.backend.auth.AuthDtos.RegisterRequest;
import com.healthwize.backend.config.AppProperties;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClient;

@Component
public class SupabaseAuthClient {
  private final AppProperties properties;
  private final RestClient restClient;

  public SupabaseAuthClient(AppProperties properties, RestClient.Builder builder) {
    this.properties = properties;
    this.restClient = builder.build();
  }

  public boolean enabled() {
    AppProperties.Supabase supabase = properties.supabase();
    return supabase != null
        && supabase.enabled()
        && StringUtils.hasText(supabase.url())
        && StringUtils.hasText(supabase.anonKey())
        && StringUtils.hasText(supabase.jwtSecret());
  }

  public SupabaseAuthResult signUp(RegisterRequest request) {
    Map<String, Object> payload = Map.of(
        "email", request.email().trim().toLowerCase(),
        "password", request.password(),
        "data", Map.of(
            "name", request.name().trim(),
            "focusKeys", request.focusKeys() == null ? List.of() : request.focusKeys()));
    return parseAuthResult(post("/auth/v1/signup", payload, anonHeaders()));
  }

  public SupabaseAuthResult signIn(String email, String password) {
    Map<String, Object> payload = Map.of("email", email.trim().toLowerCase(), "password", password);
    return parseAuthResult(post("/auth/v1/token?grant_type=password", payload, anonHeaders()));
  }

  public void deleteUser(UUID userId) {
    AppProperties.Supabase supabase = properties.supabase();
    if (supabase == null || !StringUtils.hasText(supabase.serviceRoleKey())) {
      return;
    }
    restClient.delete()
        .uri(supabase.url() + "/auth/v1/admin/users/" + userId)
        .headers(headers -> serviceHeaders(headers, supabase.serviceRoleKey()))
        .retrieve()
        .toBodilessEntity();
  }

  private Map<?, ?> post(String path, Map<String, Object> payload, Map<String, String> headers) {
    try {
      return restClient.post()
          .uri(properties.supabase().url() + path)
          .headers(httpHeaders -> headers.forEach(httpHeaders::set))
          .contentType(MediaType.APPLICATION_JSON)
          .body(payload)
          .retrieve()
          .body(Map.class);
    } catch (HttpStatusCodeException error) {
      throw new IllegalArgumentException("Supabase auth failed: " + error.getResponseBodyAsString());
    }
  }

  private Map<String, String> anonHeaders() {
    String anonKey = properties.supabase().anonKey();
    return Map.of("apikey", anonKey, HttpHeaders.AUTHORIZATION, "Bearer " + anonKey);
  }

  private void serviceHeaders(HttpHeaders headers, String serviceRoleKey) {
    headers.set("apikey", serviceRoleKey);
    headers.setBearerAuth(serviceRoleKey);
  }

  private SupabaseAuthResult parseAuthResult(Map<?, ?> payload) {
    if (payload == null) {
      throw new IllegalArgumentException("Supabase returned an empty auth response.");
    }

    Map<?, ?> user = asMap(payload.get("user"));
    if (user == null) {
      throw new IllegalArgumentException("Supabase did not return a user.");
    }

    String accessToken = string(payload.get("access_token"));
    if (!StringUtils.hasText(accessToken)) {
      throw new IllegalArgumentException("Supabase created the account but did not return a session. Confirm the email address, then login.");
    }
    UUID id = UUID.fromString(string(user.get("id")));
    String email = string(user.get("email"));
    Map<?, ?> metadata = asMap(user.get("user_metadata"));
    String name = firstText(metadata, "name", "full_name", "display_name");
    if (!StringUtils.hasText(name)) {
      name = email;
    }

    return new SupabaseAuthResult(accessToken, id, email, name, "Email", focusKeys(metadata));
  }

  private List<String> focusKeys(Map<?, ?> metadata) {
    if (metadata == null || !(metadata.get("focusKeys") instanceof List<?> values)) {
      return List.of();
    }
    return values.stream().map(String::valueOf).toList();
  }

  private String firstText(Map<?, ?> map, String... keys) {
    if (map == null) {
      return "";
    }
    for (String key : keys) {
      String value = string(map.get(key));
      if (StringUtils.hasText(value)) {
        return value;
      }
    }
    return "";
  }

  private Map<?, ?> asMap(Object value) {
    return value instanceof Map<?, ?> map ? map : null;
  }

  private String string(Object value) {
    return value == null ? "" : String.valueOf(value);
  }

  public record SupabaseAuthResult(
      String accessToken,
      UUID userId,
      String email,
      String name,
      String provider,
      List<String> focusKeys) {}
}
