package com.sahaayasetu.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "community_needs")
@Data
public class CommunityNeed {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String category;
    private Integer quantity;
    private String unit;
    private String urgency; // LOW, MEDIUM, HIGH, CRITICAL
    private String area;
    private String status = "OPEN"; // OPEN, PARTIALLY_FULFILLED, FULFILLED
    private LocalDateTime validUntil;
    private LocalDateTime createdAt = LocalDateTime.now();
}