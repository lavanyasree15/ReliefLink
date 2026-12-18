package com.relieflink.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.relieflink.entity.Partner;

public interface PartnerRepository
        extends JpaRepository<Partner, Long> {
}