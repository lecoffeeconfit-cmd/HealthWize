package com.healthwize.backend.auth;

import java.util.List;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class HealthWizeUserDetailsService implements UserDetailsService {
  private final UserRepository users;

  public HealthWizeUserDetailsService(UserRepository users) {
    this.users = users;
  }

  @Override
  public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
    UserEntity user = users.findByEmailIgnoreCase(email)
        .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    return new User(
        user.getEmail(),
        user.getPasswordHash() == null ? "{noop}supabase-managed-user" : user.getPasswordHash(),
        List.of(new SimpleGrantedAuthority("ROLE_USER")));
  }
}
