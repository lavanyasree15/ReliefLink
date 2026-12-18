
package com.relieflink.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import com.relieflink.entity.*;
import com.relieflink.repository.*;

import java.util.List;

@RestController
@RequestMapping("/api/allocations")
@CrossOrigin(origins = "http://localhost:5173")
public class AllocationController {

    @Autowired
    private AllocationRepository allocationRepo;

    @Autowired
    private NeedRepository needRepo;

    @Autowired
    private OfferRepository offerRepo;

    // View matching resources
    @GetMapping("/match/{needId}")
    public List<ResourceOffer> matchResources(
            @PathVariable Long needId) {

        AidNeed need = needRepo.findById(needId)
                .orElseThrow(() ->
                    new RuntimeException("Need not found"));

        return offerRepo
                .findByResourceTypeIgnoreCaseAndLocationIgnoreCaseAndAvailabilityStatus(
                    need.getResourceType(),
                    need.getLocation(),
                    "AVAILABLE");
    }

    // Allocate resources
    @PostMapping
    @Transactional
    public Allocation allocate(
            @RequestParam Long needId,
            @RequestParam Long offerId,
            @RequestParam Integer quantity) {

        if (quantity == null || quantity <= 0) {
            throw new RuntimeException("Invalid quantity");
        }

        AidNeed need = needRepo.findById(needId)
                .orElseThrow(() ->
                    new RuntimeException("Need not found"));

        ResourceOffer offer = offerRepo.findById(offerId)
                .orElseThrow(() ->
                    new RuntimeException("Offer not found"));

        if (!need.getResourceType().equalsIgnoreCase(
                offer.getResourceType())
            || !need.getLocation().equalsIgnoreCase(
                offer.getLocation())) {
            throw new RuntimeException("Resources do not match");
        }

        if (quantity > need.getRequiredQuantity()
                || quantity > offer.getAvailableQuantity()) {
            throw new RuntimeException("Insufficient quantity");
        }

        need.setRequiredQuantity(
            need.getRequiredQuantity() - quantity);

        offer.setAvailableQuantity(
            offer.getAvailableQuantity() - quantity);

        if (offer.getAvailableQuantity() == 0) {
            offer.setAvailabilityStatus("EXHAUSTED");
        }

        if (need.getRequiredQuantity() == 0) {
            need.setStatus("FULFILLED");
        }

        needRepo.save(need);
        offerRepo.save(offer);

        Allocation allocation = new Allocation();
        allocation.setNeedId(needId);
        allocation.setOfferId(offerId);
        allocation.setAllocatedQuantity(quantity);
        allocation.setAllocationStatus("ALLOCATED");

        return allocationRepo.save(allocation);
    }

    // View all allocations
    @GetMapping
    public List<Allocation> getAllocations() {
        return allocationRepo.findAll();
    }
}
