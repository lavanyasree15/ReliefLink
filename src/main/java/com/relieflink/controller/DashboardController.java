
package com.relieflink.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

import com.relieflink.repository.DashboardRepository;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardRepository repository;

    public DashboardController(DashboardRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/counts")
    public Map<String, Object> getCounts() {
        return repository.getDashboardCounts();
    }
}
