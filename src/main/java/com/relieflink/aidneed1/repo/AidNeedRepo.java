
package com.relieflink.aidneed1.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.relieflink.aidneed1.entity.AidNeed;

public interface AidNeedRepo extends JpaRepository<AidNeed, Long> {

    List<AidNeed> findByResourceNameContainingIgnoreCase(String resourceName);

    List<AidNeed> findByLocationContainingIgnoreCase(String location);

    List<AidNeed> findByCategoryIgnoreCase(String category);

    List<AidNeed> findByUrgencyIgnoreCase(String urgency);

    List<AidNeed> findByStatusIgnoreCase(String status);

    @Query("SELECT a FROM AidNeed a WHERE " +
           "(:category IS NULL OR LOWER(a.category) = LOWER(:category)) AND " +
           "(:urgency IS NULL OR LOWER(a.urgency) = LOWER(:urgency)) AND " +
           "(:status IS NULL OR LOWER(a.status) = LOWER(:status))")
    List<AidNeed> filterNeeds(
            @Param("category") String category,
            @Param("urgency") String urgency,
            @Param("status") String status
    );

    // Check duplicate active requests
    boolean existsByResourceNameIgnoreCaseAndCategoryIgnoreCaseAndLocationIgnoreCaseAndStatusIgnoreCase(
            String resourceName,
            String category,
            String location,
            String status
    );
}
