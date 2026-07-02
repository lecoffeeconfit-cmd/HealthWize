package com.healthwize.backend.research;

import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResearchQueryRepository extends JpaRepository<ResearchQueryEntity, UUID> {}
