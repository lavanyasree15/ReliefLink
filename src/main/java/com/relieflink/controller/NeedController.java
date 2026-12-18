
package com.relieflink.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.relieflink.entity.AidNeed;
import com.relieflink.repository.NeedRepository;

import java.util.List;

@RestController
@RequestMapping("/api/needs")
@CrossOrigin(origins = "http://localhost:5173")
public class NeedController {

    @Autowired
    private NeedRepository repository;

    @PostMapping
    public AidNeed addNeed(@RequestBody AidNeed need) {
        return repository.save(need);
    }

    @GetMapping
    public List<AidNeed> getNeeds() {
        return repository.findAll();
    }
}
