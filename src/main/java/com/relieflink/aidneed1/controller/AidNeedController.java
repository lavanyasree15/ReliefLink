package com.relieflink.aidneed1.controller;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import com.relieflink.aidneed1.entity.AidNeed;
import com.relieflink.aidneed1.services.AidNeedServices;

@RestController
@RequestMapping("/api/needs")
@CrossOrigin(origins = "http://localhost:5173")
public class AidNeedController {

    private final AidNeedServices service;

    public AidNeedController(AidNeedServices service) {
        this.service = service;
    }
    @PostMapping
    public AidNeed createNeed(@RequestBody AidNeed need) {
        return service.createNeed(need);
    }
    @GetMapping
    public List<AidNeed> getAllNeeds() {
        return service.getAllNeeds();
    }

    // Get need by ID
    @GetMapping("/{id}")
    public AidNeed getNeedById(@PathVariable Long id) {
        return service.getNeedById(id);
    }
    @PutMapping("/{id}")
    public AidNeed updateNeed(@PathVariable Long id,
                              @RequestBody AidNeed need) {
        return service.updateNeed(id, need);
    }

    @DeleteMapping("/{id}")
    public String deleteNeed(@PathVariable Long id) {
        service.deleteNeed(id);
        return "Aid request deleted successfully";
    }
    @GetMapping("/search/resource")
    public List<AidNeed> searchByResourceName(
            @RequestParam String resourceName) {
        return service.searchByResourceName(resourceName);
    }
    @GetMapping("/search/location")
    public List<AidNeed> searchByLocation(
            @RequestParam String location) {
        return service.searchByLocation(location);
    }
 // Filter needs using category, urgency and status
    @GetMapping("/filter")
    public List<AidNeed> filterNeeds(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String urgency,
            @RequestParam(required = false) String status) {

        return service.filterNeeds(category, urgency, status);
    }
 // Pagination - Get needs page by page
    @GetMapping("/page")
    public Page<AidNeed> getNeedsByPage(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        return service.getNeedsByPage(page, size);
    }
}

