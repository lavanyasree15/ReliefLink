package com.relieflink.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.relieflink.entity.Partner;
import com.relieflink.repository.PartnerRepository;
import java.util.List;

@RestController
@RequestMapping("/api/partners")
@CrossOrigin(origins = "http://localhost:5173")
public class PartnerController {

    @Autowired
    private PartnerRepository repository;

    @PostMapping
    public Partner addPartner(@RequestBody Partner partner) {
        return repository.save(partner);
    }

    @GetMapping
    public List<Partner> getPartners() {
        return repository.findAll();
    }
}