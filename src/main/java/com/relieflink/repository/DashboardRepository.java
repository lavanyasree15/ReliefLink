
package com.relieflink.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.relieflink.entity.Volunteer;
import java.util.Map;

@Repository
public interface DashboardRepository
        extends JpaRepository<Volunteer, Long> {

    @Query(value =
        "SELECT " +
        "(SELECT COUNT(*) FROM volunteers) AS totalVolunteers, " +
        "(SELECT COUNT(*) FROM resource_offers) AS totalOffers, " +
        "(SELECT COUNT(*) FROM community_needs) AS totalNeeds, " +
        "(SELECT COUNT(*) FROM volunteer_tasks " +
        "WHERE task_status = 'DELIVERED') AS deliveredTasks",
        nativeQuery = true)
    Map<String, Object> getDashboardCounts();
}
