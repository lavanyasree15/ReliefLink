package com.sahaayasetu.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "deliveries")
@Data
public class DeliveryTask {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String allocationId;
    private String volunteerId;
    private String pickupLocation;
    private String dropLocation;
    private String status = "ASSIGNED"; // ASSIGNED, PICKED_UP, DELIVERED
    private String proofNote;
    private LocalDateTime updatedAt = LocalDateTime.now();
}