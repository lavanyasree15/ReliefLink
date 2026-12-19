package com.sahaayasetu.repository;

import com.sahaayasetu.entity.DeliveryTask;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DeliveryRepository extends JpaRepository<DeliveryTask, Long> {
}