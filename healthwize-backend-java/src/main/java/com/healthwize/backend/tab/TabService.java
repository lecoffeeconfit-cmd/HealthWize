package com.healthwize.backend.tab;

import com.healthwize.backend.auth.AuthService;
import com.healthwize.backend.auth.UserEntity;
import com.healthwize.backend.tab.TabDtos.TabRequest;
import com.healthwize.backend.tab.TabDtos.TabResponse;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TabService {
  private final AuthService authService;
  private final HealthTabRepository tabs;

  public TabService(AuthService authService, HealthTabRepository tabs) {
    this.authService = authService;
    this.tabs = tabs;
  }

  public List<TabResponse> list(String email) {
    UserEntity user = authService.currentUser(email);
    return tabs.findByUserOrderByCreatedAtDesc(user).stream().map(TabResponse::from).toList();
  }

  @Transactional
  public TabResponse create(String email, TabRequest request) {
    UserEntity user = authService.currentUser(email);
    HealthTabEntity tab = new HealthTabEntity();
    tab.setUser(user);
    tab.setIssue(request.issue().trim());
    tab.setLabel(labelFor(request.issue()));
    tab.setIntent(request.intent().trim());
    tab.setIntensity(request.intensity().trim());
    tab.setResearchSources(TabDtos.join(request.researchSources()));
    tab.setEvidenceFilters(TabDtos.join(request.evidenceFilters()));
    return TabResponse.from(tabs.save(tab));
  }

  @Transactional
  public TabResponse update(String email, UUID id, TabRequest request) {
    UserEntity user = authService.currentUser(email);
    HealthTabEntity tab = tabs.findByIdAndUser(id, user).orElseThrow(() -> new IllegalArgumentException("Tab not found."));
    tab.setIssue(request.issue().trim());
    tab.setLabel(labelFor(request.issue()));
    tab.setIntent(request.intent().trim());
    tab.setIntensity(request.intensity().trim());
    tab.setResearchSources(TabDtos.join(request.researchSources()));
    tab.setEvidenceFilters(TabDtos.join(request.evidenceFilters()));
    return TabResponse.from(tabs.save(tab));
  }

  @Transactional
  public void delete(String email, UUID id) {
    UserEntity user = authService.currentUser(email);
    HealthTabEntity tab = tabs.findByIdAndUser(id, user).orElseThrow(() -> new IllegalArgumentException("Tab not found."));
    tabs.delete(tab);
  }

  private String labelFor(String issue) {
    String clean = issue == null ? "Custom tab" : issue.trim();
    if (clean.isBlank()) {
      return "Custom tab";
    }
    String first = clean.length() > 42 ? clean.substring(0, 42) : clean;
    return Character.toUpperCase(first.charAt(0)) + first.substring(1);
  }
}
