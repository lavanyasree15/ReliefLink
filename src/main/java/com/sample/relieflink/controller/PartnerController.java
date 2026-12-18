package com.sample.relieflink.controller;

import com.sample.relieflink.entity.PartnerOrganization;
import com.sample.relieflink.entity.VerificationStatus;
import com.sample.relieflink.repository.PartnerOrganizationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/partners")
@RequiredArgsConstructor
public class PartnerController {

    private final PartnerOrganizationRepository partnerRepository;

    @GetMapping
    public List<PartnerOrganization> getAllPartners(@RequestParam(required = false) VerificationStatus status) {
        if (status != null) {
            return partnerRepository.findByVerificationStatus(status);
        }
        return partnerRepository.findAll();
    }

    @PatchMapping("/{id}/verify")
    public ResponseEntity<PartnerOrganization> updateVerification(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        PartnerOrganization partner = partnerRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Partner not found"));

        String statusStr = body.get("status");
        if (statusStr == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "status is required (VERIFIED or REJECTED)");
        }

        try {
            partner.setVerificationStatus(VerificationStatus.valueOf(statusStr.toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid status. Use PENDING, VERIFIED, or REJECTED");
        }

        return ResponseEntity.ok(partnerRepository.save(partner));
    }
}