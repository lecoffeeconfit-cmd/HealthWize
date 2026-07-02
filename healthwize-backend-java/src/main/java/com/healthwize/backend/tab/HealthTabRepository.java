package com.healthwize.backend.tab;

import com.healthwize.backend.auth.UserEntity;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HealthTabRepository extends JpaRepository<HealthTabEntity, UUID> {
  List<HealthTabEntity> findByUserOrderByCreatedAtDesc(UserEntity user);

  Optional<HealthTabEntity> findByIdAndUser(UUID id, UserEntity user);
}
