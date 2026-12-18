package com.sample.relieflink.repository;

import com.sample.relieflink.entity.PartnerOrganization;
import com.sample.relieflink.entity.VerificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PartnerOrganizationRepository extends JpaRepository<PartnerOrganization, Long> {
    Optional<PartnerOrganization> findByUserId(Long userId);
    List<PartnerOrganization> findByVerificationStatus(VerificationStatus status);
}