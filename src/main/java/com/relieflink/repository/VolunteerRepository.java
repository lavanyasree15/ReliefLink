package com.relieflink.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.relieflink.entity.Volunteer;

public interface VolunteerRepository
        extends JpaRepository<Volunteer, Long> {
}