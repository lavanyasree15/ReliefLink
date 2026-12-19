package com.sahaayasetu.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "field_coordinators")
@Data
public class FieldCoordinator {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String passwordHash;
    private String region;
    private String status = "ACTIVE";
    private LocalDateTime createdAt = LocalDateTime.now();
}