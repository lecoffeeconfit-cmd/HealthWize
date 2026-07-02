package com.healthwize.backend.profile;

import com.healthwize.backend.auth.UserEntity;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HealthProfileRepository extends JpaRepository<HealthProfileEntity, UUID> {
  Optional<HealthProfileEntity> findByUser(UserEntity user);
}
