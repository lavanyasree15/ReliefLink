
package com.relieflink.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.relieflink.entity.ResourceOffer;
import com.relieflink.repository.OfferRepository;

import java.util.List;

@RestController
@RequestMapping("/api/offers")
@CrossOrigin(origins = "http://localhost:5173")
public class OfferController {

    @Autowired
    private OfferRepository repository;

    // Add new resource offer
    @PostMapping
    public ResourceOffer addOffer(
            @RequestBody ResourceOffer offer) {

        offer.setAvailabilityStatus("AVAILABLE");
        return repository.save(offer);
    }

    // View all resource offers
    @GetMapping
    public List<ResourceOffer> getOffers() {
        return repository.findAll();
    }

    // View one resource offer
    @GetMapping("/{id}")
    public ResourceOffer getOffer(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Offer not found"));
    }
}
