package com.healthwize.backend.auth;

import com.healthwize.backend.auth.AuthDtos.AuthResponse;
import com.healthwize.backend.auth.AuthDtos.LoginRequest;
import com.healthwize.backend.auth.AuthDtos.RegisterRequest;
import com.healthwize.backend.auth.AuthDtos.UserResponse;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class AuthController {
  private final AuthService authService;

  public AuthController(AuthService authService) {
    this.authService = authService;
  }

  @GetMapping("/health")
  public Map<String, String> health() {
    return Map.of("status", "ok", "service", "healthwize-backend");
  }

  @PostMapping("/auth/register")
  public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
    return authService.register(request);
  }

  @PostMapping("/auth/login")
  public AuthResponse login(@Valid @RequestBody LoginRequest request) {
    return authService.login(request);
  }

  @GetMapping("/auth/me")
  public UserResponse me(Principal principal) {
    return UserResponse.from(authService.currentUser(principal.getName()));
  }

  @PostMapping("/auth/logout")
  public Map<String, String> logout() {
    return Map.of("status", "client-token-cleared");
  }

  @DeleteMapping("/users/me")
  public ResponseEntity<Void> deleteCurrentUser(Principal principal) {
    authService.deleteCurrentUser(principal.getName());
    return ResponseEntity.noContent().build();
  }
}
