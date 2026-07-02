package com.healthwize.backend.tab;

import com.healthwize.backend.tab.TabDtos.TabRequest;
import com.healthwize.backend.tab.TabDtos.TabResponse;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;
import java.util.UUID;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/tabs")
public class TabController {
  private final TabService tabService;

  public TabController(TabService tabService) {
    this.tabService = tabService;
  }

  @GetMapping
  public List<TabResponse> list(Principal principal) {
    return tabService.list(principal.getName());
  }

  @PostMapping
  public TabResponse create(Principal principal, @Valid @RequestBody TabRequest request) {
    return tabService.create(principal.getName(), request);
  }

  @PutMapping("/{id}")
  public TabResponse update(Principal principal, @PathVariable UUID id, @Valid @RequestBody TabRequest request) {
    return tabService.update(principal.getName(), id, request);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(Principal principal, @PathVariable UUID id) {
    tabService.delete(principal.getName(), id);
    return ResponseEntity.noContent().build();
  }
}
