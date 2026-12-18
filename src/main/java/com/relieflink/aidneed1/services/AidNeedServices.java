
package com.relieflink.aidneed1.services;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.relieflink.aidneed1.entity.AidNeed;
import com.relieflink.aidneed1.repo.AidNeedRepo;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AidNeedServices {

    private final AidNeedRepo repo;

    public AidNeedServices(AidNeedRepo repo) {
        this.repo = repo;
    }

    // Create need with duplicate detection
    public AidNeed createNeed(AidNeed need) {

        boolean duplicate = repo
                .existsByResourceNameIgnoreCaseAndCategoryIgnoreCaseAndLocationIgnoreCaseAndStatusIgnoreCase(
                        need.getResourceName(),
                        need.getCategory(),
                        need.getLocation(),
                        "ACTIVE"
                );

        if (duplicate) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Duplicate aid request! An active request already exists for this resource and location."
            );
        }

        return repo.save(need);
    }

    public List<AidNeed> getAllNeeds() {
        return repo.findAll();
    }

    public AidNeed getNeedById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Aid request not found"));
    }

    public AidNeed updateNeed(Long id, AidNeed updatedNeed) {

        AidNeed need = getNeedById(id);

        need.setResourceName(updatedNeed.getResourceName());
        need.setCategory(updatedNeed.getCategory());
        need.setQuantity(updatedNeed.getQuantity());
        need.setUnit(updatedNeed.getUnit());
        need.setLocation(updatedNeed.getLocation());
        need.setUrgency(updatedNeed.getUrgency());
        need.setDescription(updatedNeed.getDescription());
        need.setStatus(updatedNeed.getStatus());

        return repo.save(need);
    }

    public void deleteNeed(Long id) {
        AidNeed need = getNeedById(id);
        repo.delete(need);
    }

    public List<AidNeed> searchByResourceName(String resourceName) {
        return repo.findByResourceNameContainingIgnoreCase(resourceName);
    }

    public List<AidNeed> searchByLocation(String location) {
        return repo.findByLocationContainingIgnoreCase(location);
    }

    public List<AidNeed> filterByCategory(String category) {
        return repo.findByCategoryIgnoreCase(category);
    }

    public List<AidNeed> filterByUrgency(String urgency) {
        return repo.findByUrgencyIgnoreCase(urgency);
    }

    public List<AidNeed> filterByStatus(String status) {
        return repo.findByStatusIgnoreCase(status);
    }

    public List<AidNeed> filterNeeds(
            String category, String urgency, String status) {

        return repo.filterNeeds(category, urgency, status);
    }

    // Pagination
    public Page<AidNeed> getNeedsByPage(int page, int size) {

        Pageable pageable = PageRequest.of(page, size);
        return repo.findAll(pageable);
    }
}
