package com.sahaayasetu.repository;

import com.sahaayasetu.entity.PartnerOrganization;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PartnerRepository extends JpaRepository<PartnerOrganization, Long> {
    Optional<PartnerOrganization> findByEmail(String email);
}