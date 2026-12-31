package com.example.tutoring.controller;

import com.example.tutoring.entity.Coordinator;
import com.example.tutoring.service.CoordinatorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/coordinators")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CoordinatorController {

    private final CoordinatorService coordinatorService;

    @GetMapping
    public List<Coordinator> getAllCoordinators() {
        return coordinatorService.getAllCoordinators();
    }

    @GetMapping("/{id}")
    public Coordinator getCoordinatorById(@PathVariable Integer id) {
        return coordinatorService.getCoordinatorById(id);
    }

    @PostMapping
    public Coordinator createCoordinator(@RequestBody Coordinator coordinator) {
        return coordinatorService.createCoordinator(coordinator);
    }

    @PutMapping("/{id}")
    public Coordinator updateCoordinator(@PathVariable Integer id, @RequestBody Coordinator coordinator) {
        return coordinatorService.updateCoordinator(id, coordinator);
    }

    @DeleteMapping("/{id}")
    public void deleteCoordinator(@PathVariable Integer id) {
        coordinatorService.deleteCoordinator(id);
    }
}