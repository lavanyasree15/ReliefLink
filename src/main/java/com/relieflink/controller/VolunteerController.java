
package com.relieflink.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.relieflink.entity.Volunteer;
import com.relieflink.entity.VolunteerTask;

import com.relieflink.repository.VolunteerRepository;
import com.relieflink.repository.TaskRepository;

import java.util.List;

@RestController
@RequestMapping("/api/volunteers")
@CrossOrigin(origins = "http://localhost:5173")
public class VolunteerController {

    @Autowired
    private VolunteerRepository volunteerRepo;

    @Autowired
    private TaskRepository taskRepo;

    // 1. Register Volunteer
    @PostMapping
    public Volunteer register(
            @RequestBody Volunteer volunteer) {

        return volunteerRepo.save(volunteer);
    }

    // 2. View All Volunteers
    @GetMapping
    public List<Volunteer> getVolunteers() {

        return volunteerRepo.findAll();
    }

    // 3. Assign Task to Volunteer
    @PostMapping("/assign")
    public VolunteerTask assignTask(
            @RequestBody VolunteerTask task) {

        if (task.getVolunteerId() == null ||
                !volunteerRepo.existsById(
                    task.getVolunteerId())) {

            throw new RuntimeException(
                "Volunteer not found");
        }

        if (task.getAllocationId() == null ||
                task.getPickupLocation() == null ||
                task.getDeliveryLocation() == null) {

            throw new RuntimeException(
                "Task details are required");
        }

        task.setTaskStatus("ASSIGNED");

        return taskRepo.save(task);
    }

    // 4. View All Tasks
    @GetMapping("/tasks")
    public List<VolunteerTask> getTasks() {

        return taskRepo.findAll();
    }

    // 5. View Tasks Assigned to Particular Volunteer
    @GetMapping("/{id}/tasks")
    public List<VolunteerTask> getVolunteerTasks(
            @PathVariable Long id) {

        if (!volunteerRepo.existsById(id)) {
            throw new RuntimeException(
                "Volunteer not found");
        }

        return taskRepo.findByVolunteerId(id);
    }

    // 6. Accept Task
    @PutMapping("/tasks/{id}/accept")
    public VolunteerTask acceptTask(
            @PathVariable Long id) {

        VolunteerTask task = taskRepo.findById(id)
                .orElseThrow(() ->
                    new RuntimeException(
                        "Task not found"));

        if (!"ASSIGNED".equals(task.getTaskStatus())) {
            throw new RuntimeException(
                "Task is not available for acceptance");
        }

        task.setTaskStatus("ACCEPTED");

        return taskRepo.save(task);
    }
    

	@PutMapping("/tasks/{id}/pickup")
	public VolunteerTask pickup(@PathVariable Long id) {
	
	    VolunteerTask task = taskRepo.findById(id)
	        .orElseThrow(() ->
	            new RuntimeException("Task not found"));
	
	    if (!"ACCEPTED".equals(task.getTaskStatus())) {
	        throw new RuntimeException("Accept task first");
	    }
	
	    task.setTaskStatus("PICKED_UP");
	
	    return taskRepo.save(task);
	}
	

    // Confirm Delivery
    @PutMapping("/tasks/{id}/deliver")
    public VolunteerTask deliver(@PathVariable Long id) {

        VolunteerTask task = taskRepo.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Task not found"));

        if (!"PICKED_UP".equals(task.getTaskStatus())) {
            throw new RuntimeException("Pickup first");
        }

        task.setTaskStatus("DELIVERED");

        return taskRepo.save(task);
    }


}
