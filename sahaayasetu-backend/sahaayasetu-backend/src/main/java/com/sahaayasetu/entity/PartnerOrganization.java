package com.sahaayasetu.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "partner_organizations")
@Data
public class PartnerOrganization {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String type;
    private String contactPerson;
    private String email;
    private String passwordHash;
    private String serviceArea;
    private String verificationStatus = "PENDING"; // PENDING, VERIFIED, REJECTED
    private LocalDateTime createdAt = LocalDateTime.now();
}