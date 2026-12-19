package com.sahaayasetu.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "resource_offers")
@Data
public class ResourceOffer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long partnerId;
    private String category;
    private Integer quantity;
    private Integer availableQuantity;
    private String unit;
    private String area;
    private String status = "AVAILABLE";
    private LocalDateTime availableUntil;
    private LocalDateTime createdAt = LocalDateTime.now();
}