package com.healthwize.backend.auth;

import com.healthwize.backend.auth.AuthDtos.AuthResponse;
import com.healthwize.backend.auth.AuthDtos.LoginRequest;
import com.healthwize.backend.auth.AuthDtos.RegisterRequest;
import java.util.List;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
  private final UserRepository users;
  private final PasswordEncoder passwordEncoder;
  private final AuthenticationManager authenticationManager;
  private final JwtService jwtService;
  private final SupabaseAuthClient supabaseAuthClient;
  private final UserAccountService userAccountService;

  public AuthService(
      UserRepository users,
      PasswordEncoder passwordEncoder,
      AuthenticationManager authenticationManager,
      JwtService jwtService,
      SupabaseAuthClient supabaseAuthClient,
      UserAccountService userAccountService) {
    this.users = users;
    this.passwordEncoder = passwordEncoder;
    this.authenticationManager = authenticationManager;
    this.jwtService = jwtService;
    this.supabaseAuthClient = supabaseAuthClient;
    this.userAccountService = userAccountService;
  }

  @Transactional
  public AuthResponse register(RegisterRequest request) {
    if (supabaseAuthClient.enabled()) {
      SupabaseAuthClient.SupabaseAuthResult result = supabaseAuthClient.signUp(request);
      UserEntity user = userAccountService.upsertSupabaseUser(
          result.userId(),
          result.email(),
          result.name(),
          result.provider(),
          result.focusKeys().isEmpty() ? request.focusKeys() : result.focusKeys());
      return new AuthResponse(result.accessToken(), AuthDtos.UserResponse.from(user));
    }

    String email = request.email().trim().toLowerCase();
    if (users.existsByEmailIgnoreCase(email)) {
      throw new IllegalArgumentException("An account already exists for that email.");
    }

    UserEntity user = new UserEntity();
    user.setName(request.name().trim());
    user.setEmail(email);
    user.setPasswordHash(passwordEncoder.encode(request.password()));
    user.setFocusKeys(request.focusKeys() == null || request.focusKeys().isEmpty()
        ? userAccountService.defaultFocusKeys()
        : request.focusKeys());

    UserEntity saved = users.save(user);
    return new AuthResponse(jwtService.createToken(saved), AuthDtos.UserResponse.from(saved));
  }

  public AuthResponse login(LoginRequest request) {
    if (supabaseAuthClient.enabled()) {
      SupabaseAuthClient.SupabaseAuthResult result = supabaseAuthClient.signIn(request.email(), request.password());
      UserEntity user = userAccountService.upsertSupabaseUser(
          result.userId(),
          result.email(),
          result.name(),
          result.provider(),
          result.focusKeys());
      return new AuthResponse(result.accessToken(), AuthDtos.UserResponse.from(user));
    }

    authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(request.email().trim().toLowerCase(), request.password()));
    UserEntity user = users.findByEmailIgnoreCase(request.email())
        .orElseThrow(() -> new IllegalArgumentException("User not found."));
    return new AuthResponse(jwtService.createToken(user), AuthDtos.UserResponse.from(user));
  }

  public UserEntity currentUser(String email) {
    return userAccountService.currentUser(email);
  }

  @Transactional
  public void deleteCurrentUser(String email) {
    UserEntity user = currentUser(email);
    if (supabaseAuthClient.enabled()) {
      supabaseAuthClient.deleteUser(user.getId());
    }
    users.delete(user);
  }
}
