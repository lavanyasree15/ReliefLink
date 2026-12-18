package com.sample.relieflink.controller;

import com.sample.relieflink.dto.LoginRequest;
import com.sample.relieflink.dto.RegisterRequest;
import com.sample.relieflink.entity.*;
import com.sample.relieflink.repository.PartnerOrganizationRepository;
import com.sample.relieflink.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PartnerOrganizationRepository partnerRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    @Transactional
    public ResponseEntity register(@Valid @RequestBody RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
        }

        User user = new User();
        user.setName(req.getName());
        user.setEmail(req.getEmail().toLowerCase().trim());
        user.setPasswordHash(passwordEncoder.encode(req.getPassword()));
        user.setRole(req.getRole());
        User savedUser = userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("id", savedUser.getId());
        response.put("name", savedUser.getName());
        response.put("email", savedUser.getEmail());
        response.put("role", savedUser.getRole());

        if (req.getRole() == Role.PARTNER) {
            if (req.getOrganizationName() == null || req.getOrganizationName().isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Organization name is required for PARTNER");
            }
            PartnerOrganization partner = new PartnerOrganization();
            partner.setUser(savedUser);
            partner.setName(req.getOrganizationName());
            partner.setType(req.getOrganizationType() != null ? req.getOrganizationType() : "NGO");
            partner.setContactPerson(req.getContactPerson() != null ? req.getContactPerson() : req.getName());
            partner.setServiceArea(req.getServiceArea() != null ? req.getServiceArea() : "General");
            partner.setVerificationStatus(VerificationStatus.PENDING);
            PartnerOrganization savedPartner = partnerRepository.save(partner);
            response.put("partnerId", savedPartner.getId());
            response.put("verificationStatus", savedPartner.getVerificationStatus());
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity login(@Valid @RequestBody LoginRequest req) {
        User user = userRepository.findByEmail(req.getEmail().toLowerCase().trim())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(req.getPassword(), user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        Map<String, Object> response = new HashMap<>();
        response.put("id", user.getId());
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());

        if (user.getRole() == Role.PARTNER) {
            partnerRepository.findByUserId(user.getId()).ifPresent(p -> {
                response.put("partnerId", p.getId());
                response.put("verificationStatus", p.getVerificationStatus());
            });
        }

        return ResponseEntity.ok(response);
    }
}