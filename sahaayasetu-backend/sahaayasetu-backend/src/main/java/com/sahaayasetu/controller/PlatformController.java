package com.sahaayasetu.controller;

import com.sahaayasetu.entity.Allocation;
import com.sahaayasetu.entity.AuditLog;
import com.sahaayasetu.entity.CommunityNeed;
import com.sahaayasetu.entity.DeliveryTask;
import com.sahaayasetu.entity.DuplicateReview;
import com.sahaayasetu.entity.Notification;
import com.sahaayasetu.entity.PartnerOrganization;
import com.sahaayasetu.entity.ResourceOffer;
import com.sahaayasetu.repository.AllocationRepository;
import com.sahaayasetu.repository.AuditLogRepository;
import com.sahaayasetu.repository.CommunityNeedRepository;
import com.sahaayasetu.repository.DeliveryRepository;
import com.sahaayasetu.repository.DuplicateReviewRepository;
import com.sahaayasetu.repository.NotificationRepository;
import com.sahaayasetu.repository.PartnerRepository;
import com.sahaayasetu.repository.ResourceOfferRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class PlatformController {

    private final PartnerRepository partnerRepo;
    private final CommunityNeedRepository needRepo;
    private final ResourceOfferRepository offerRepo;
    private final AllocationRepository allocationRepo;
    private final DeliveryRepository deliveryRepo;
    private final DuplicateReviewRepository duplicateReviewRepo;
    private final NotificationRepository notificationRepo;
    private final AuditLogRepository auditLogRepo;

    // 1. Partners
    @GetMapping("/partners")
    public List<PartnerOrganization> getPartners() {
        return partnerRepo.findAll();
    }

    @PostMapping("/partners")
    public ResponseEntity<PartnerOrganization> createPartner(@RequestBody PartnerOrganization partner) {
        return ResponseEntity.status(201).body(partnerRepo.save(partner));
    }

    @PatchMapping("/partners/{id}/verify")
    public ResponseEntity<PartnerOrganization> verifyPartner(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return partnerRepo.findById(id).map(partner -> {
            if (body.containsKey("verificationStatus")) {
                partner.setVerificationStatus(body.get("verificationStatus"));
            }
            return ResponseEntity.ok(partnerRepo.save(partner));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 2. Community Needs
    @GetMapping("/community-needs")
    public List<CommunityNeed> getNeeds() {
        return needRepo.findAll();
    }

    @PostMapping("/community-needs")
    public ResponseEntity<CommunityNeed> createNeed(@RequestBody CommunityNeed need) {
        return ResponseEntity.status(201).body(needRepo.save(need));
    }

    @PatchMapping("/community-needs/{id}/status")
    public ResponseEntity<CommunityNeed> updateNeedStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return needRepo.findById(id).map(need -> {
            if (body.containsKey("status")) {
                need.setStatus(body.get("status"));
            }
            return ResponseEntity.ok(needRepo.save(need));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 3. Resource Offers
    @GetMapping("/resource-offers")
    public List<ResourceOffer> getOffers() {
        return offerRepo.findAll();
    }

    @PostMapping("/resource-offers")
    public ResponseEntity<ResourceOffer> createOffer(@RequestBody ResourceOffer offer) {
        offer.setAvailableQuantity(offer.getQuantity());
        return ResponseEntity.status(201).body(offerRepo.save(offer));
    }

    @PatchMapping("/resource-offers/{id}/status")
    public ResponseEntity<ResourceOffer> updateOfferStatus(
            @PathVariable Long id,
            @RequestBody Map<String, Object> body) {
        return offerRepo.findById(id).map(offer -> {
            if (body.containsKey("status")) {
                offer.setStatus(String.valueOf(body.get("status")));
            }
            if (body.containsKey("availableQuantity")) {
                offer.setAvailableQuantity(Integer.parseInt(String.valueOf(body.get("availableQuantity"))));
            }
            return ResponseEntity.ok(offerRepo.save(offer));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 4. Allocations
    @GetMapping("/allocations")
    public List<Allocation> getAllocations() {
        return allocationRepo.findAll();
    }

    @PostMapping("/allocations")
    public ResponseEntity<Allocation> createAllocation(@RequestBody Allocation allocation) {
        return ResponseEntity.status(201).body(allocationRepo.save(allocation));
    }

    // 5. Deliveries / Volunteer Tasks
    @GetMapping("/deliveries")
    public List<DeliveryTask> getDeliveries() {
        return deliveryRepo.findAll();
    }

    @PostMapping("/deliveries")
    public ResponseEntity<DeliveryTask> createDelivery(@RequestBody DeliveryTask task) {
        return ResponseEntity.status(201).body(deliveryRepo.save(task));
    }

    @PatchMapping("/deliveries/{id}/status")
    public ResponseEntity<DeliveryTask> updateDeliveryStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return deliveryRepo.findById(id).map(task -> {
            task.setStatus(body.getOrDefault("status", task.getStatus()));
            task.setProofNote(body.getOrDefault("proofNote", task.getProofNote()));
            return ResponseEntity.ok(deliveryRepo.save(task));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 6. Duplicate Reviews
    @GetMapping("/duplicate-requests")
    public List<DuplicateReview> getDuplicates() {
        return duplicateReviewRepo.findAll();
    }

    @PostMapping("/duplicate-requests")
    public ResponseEntity<DuplicateReview> createDuplicate(@RequestBody DuplicateReview review) {
        return ResponseEntity.status(201).body(duplicateReviewRepo.save(review));
    }

    @PatchMapping("/duplicate-requests/{id}")
    public ResponseEntity<DuplicateReview> updateDuplicate(
            @PathVariable Long id,
            @RequestBody DuplicateReview updated) {
        return duplicateReviewRepo.findById(id).map(review -> {
            if (updated.getReviewStatus() != null) {
                review.setReviewStatus(updated.getReviewStatus());
            }
            if (updated.getReviewedBy() != null) {
                review.setReviewedBy(updated.getReviewedBy());
            }
            review.setReviewedAt(LocalDateTime.now());
            return ResponseEntity.ok(duplicateReviewRepo.save(review));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 7. Notifications
    @GetMapping("/notifications")
    public List<Notification> getNotifications() {
        return notificationRepo.findAll();
    }

    @PostMapping("/notifications")
    public ResponseEntity<Notification> createNotification(@RequestBody Notification notification) {
        return ResponseEntity.status(201).body(notificationRepo.save(notification));
    }

    @PatchMapping("/notifications/{id}/read")
    public ResponseEntity<Notification> markNotificationRead(@PathVariable Long id) {
        return notificationRepo.findById(id).map(n -> {
            n.setRead(true);
            return ResponseEntity.ok(notificationRepo.save(n));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 8. Audit Logs
    @GetMapping("/audit-logs")
    public List<AuditLog> getAuditLogs() {
        return auditLogRepo.findAll();
    }

    @PostMapping("/audit-logs")
    public ResponseEntity<AuditLog> createAuditLog(@RequestBody AuditLog log) {
        return ResponseEntity.status(201).body(auditLogRepo.save(log));
    }
}