package com.sahaayasetu.repository;

import com.sahaayasetu.entity.FieldCoordinator;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CoordinatorRepository extends JpaRepository<FieldCoordinator, Long> {
    Optional<FieldCoordinator> findByEmail(String email);
}