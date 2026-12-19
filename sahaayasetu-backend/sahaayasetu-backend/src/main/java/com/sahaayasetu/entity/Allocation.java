package com.sahaayasetu.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "allocations")
@Data
public class Allocation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String needId;
    private String offerId;
    private String partnerId;
    private Integer quantityAllocated;
    private String status = "ALLOCATED";
    private LocalDateTime allocatedAt = LocalDateTime.now();
}