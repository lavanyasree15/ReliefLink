
package com.relieflink.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.relieflink.entity.VolunteerTask;
import java.util.List;

public interface TaskRepository
        extends JpaRepository<VolunteerTask, Long> {

    List<VolunteerTask> findByVolunteerId(Long volunteerId);
}
