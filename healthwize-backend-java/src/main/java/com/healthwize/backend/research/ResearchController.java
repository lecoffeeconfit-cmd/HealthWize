package com.healthwize.backend.research;

import com.healthwize.backend.research.ResearchDtos.ResearchSearchRequest;
import com.healthwize.backend.research.ResearchDtos.ResearchSearchResponse;
import jakarta.validation.Valid;
import java.security.Principal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/research")
public class ResearchController {
  private final ResearchService researchService;

  public ResearchController(ResearchService researchService) {
    this.researchService = researchService;
  }

  @PostMapping("/search")
  public ResearchSearchResponse search(Principal principal, @Valid @RequestBody ResearchSearchRequest request) {
    return researchService.search(principal.getName(), request);
  }
}
