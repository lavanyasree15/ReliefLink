
package com.relieflink.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.relieflink.entity.ResourceOffer;
import java.util.List;
public interface OfferRepository
        extends JpaRepository<ResourceOffer, Long> {
	List<ResourceOffer> findByResourceTypeIgnoreCaseAndLocationIgnoreCaseAndAvailabilityStatus(
		    String resourceType, String location, String availabilityStatus
		);
	
}
