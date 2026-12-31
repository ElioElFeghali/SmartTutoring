package com.example.tutoring.controller;

import com.example.tutoring.entity.TutorAvailability;
import com.example.tutoring.service.TutorAvailabilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tutor-availabilities")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class TutorAvailabilityController {

    private final TutorAvailabilityService tutorAvailabilityService;

    @GetMapping
    public List<TutorAvailability> getAllTutorAvailabilities() {
        return tutorAvailabilityService.getAllTutorAvailabilities();
    }

    @GetMapping("/{id}")
    public TutorAvailability getTutorAvailabilityById(@PathVariable Integer id) {
        return tutorAvailabilityService.getTutorAvailabilityById(id);
    }

    @PostMapping
    public TutorAvailability createTutorAvailability(@RequestBody TutorAvailability tutorAvailability) {
        return tutorAvailabilityService.createTutorAvailability(tutorAvailability);
    }

    @PutMapping("/{id}")
    public TutorAvailability updateTutorAvailability(@PathVariable Integer id,
                                                     @RequestBody TutorAvailability tutorAvailability) {
        return tutorAvailabilityService.updateTutorAvailability(id, tutorAvailability);
    }

    @DeleteMapping("/{id}")
    public void deleteTutorAvailability(@PathVariable Integer id) {
        tutorAvailabilityService.deleteTutorAvailability(id);
    }
}