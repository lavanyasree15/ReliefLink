
package com.relieflink.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.relieflink.entity.AidNeed;
import java.util.List;
public interface NeedRepository
        extends JpaRepository<AidNeed, Long> {
	List<AidNeed> findByResourceTypeIgnoreCaseAndLocationIgnoreCaseAndStatus(
		    String resourceType, String location, String status
		);
}
