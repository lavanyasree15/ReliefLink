package com.sahaayasetu.controller;

import com.sahaayasetu.entity.FieldCoordinator;
import com.sahaayasetu.entity.PartnerOrganization;
import com.sahaayasetu.entity.Volunteer;
import com.sahaayasetu.repository.CoordinatorRepository;
import com.sahaayasetu.repository.PartnerRepository;
import com.sahaayasetu.repository.VolunteerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final PartnerRepository partnerRepo;
    private final CoordinatorRepository coordinatorRepo;
    private final VolunteerRepository volunteerRepo;

    // 1. PARTNER
    @PostMapping("/partner/register")
    public ResponseEntity<?> registerPartner(@RequestBody PartnerOrganization partner) {
        PartnerOrganization saved = partnerRepo.save(partner);
        return ResponseEntity.status(201).body(Map.of(
            "token", "token-" + UUID.randomUUID(),
            "role", "PARTNER",
            "user", saved
        ));
    }

    @PostMapping("/partner/login")
    public ResponseEntity<?> loginPartner(@RequestBody Map<String, String> body) {
        Optional<PartnerOrganization> match = partnerRepo.findByEmail(body.get("email"));
        if (match.isPresent()) {
            return ResponseEntity.ok(Map.of(
                "token", "token-" + UUID.randomUUID(),
                "role", "PARTNER",
                "user", match.get()
            ));
        }
        return ResponseEntity.status(401).body(Map.of("message", "Invalid partner credentials"));
    }

    // 2. FIELD COORDINATOR
    @PostMapping("/coordinator/validate-invitation")
    public ResponseEntity<?> validateInvite(@RequestBody Map<String, String> body) {
        String token = body.getOrDefault("token", "").trim().toUpperCase();
        if (token.startsWith("COORD-") || token.equals("SAHAAYA-2026")) {
            return ResponseEntity.ok(Map.of("valid", true, "token", token, "region", "Vijayawada"));
        }
        return ResponseEntity.status(400).body(Map.of("valid", false, "message", "Invalid invitation code"));
    }

    @PostMapping("/coordinator/activate")
    public ResponseEntity<?> activateCoordinator(@RequestBody FieldCoordinator coord) {
        FieldCoordinator saved = coordinatorRepo.save(coord);
        return ResponseEntity.status(201).body(Map.of(
            "token", "token-" + UUID.randomUUID(),
            "role", "COORDINATOR",
            "user", saved
        ));
    }

    @PostMapping("/coordinator/login")
    public ResponseEntity<?> loginCoordinator(@RequestBody Map<String, String> body) {
        Optional<FieldCoordinator> match = coordinatorRepo.findByEmail(body.get("email"));
        if (match.isPresent()) {
            return ResponseEntity.ok(Map.of(
                "token", "token-" + UUID.randomUUID(),
                "role", "COORDINATOR",
                "user", match.get()
            ));
        }
        return ResponseEntity.status(401).body(Map.of("message", "Invalid coordinator credentials"));
    }

    // 3. VOLUNTEER
    @PostMapping("/volunteer/register")
    public ResponseEntity<?> registerVolunteer(@RequestBody Volunteer vol) {
        Volunteer saved = volunteerRepo.save(vol);
        return ResponseEntity.status(201).body(Map.of(
            "token", "token-" + UUID.randomUUID(),
            "role", "VOLUNTEER",
            "user", saved
        ));
    }

    @PostMapping("/volunteer/login")
    public ResponseEntity<?> loginVolunteer(@RequestBody Map<String, String> body) {
        Optional<Volunteer> match = volunteerRepo.findByEmail(body.get("email"));
        if (match.isPresent()) {
            return ResponseEntity.ok(Map.of(
                "token", "token-" + UUID.randomUUID(),
                "role", "VOLUNTEER",
                "user", match.get()
            ));
        }
        return ResponseEntity.status(401).body(Map.of("message", "Invalid volunteer credentials"));
    }
}