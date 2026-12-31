package com.example.tutoring.service;

import com.example.tutoring.entity.TutorAvailability;
import com.example.tutoring.repository.TutorAvailabilityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TutorAvailabilityService {

    private final TutorAvailabilityRepository tutorAvailabilityRepository;

    public List<TutorAvailability> getAllTutorAvailabilities() {
        return tutorAvailabilityRepository.findAll();
    }

    public TutorAvailability getTutorAvailabilityById(Integer id) {
        return tutorAvailabilityRepository.findById(id).orElse(null);
    }

    public TutorAvailability createTutorAvailability(TutorAvailability tutorAvailability) {
        return tutorAvailabilityRepository.save(tutorAvailability);
    }

    public TutorAvailability updateTutorAvailability(Integer id, TutorAvailability updated) {
        updated.setTutorAvailabilityID(id);
        return tutorAvailabilityRepository.save(updated);
    }

    public void deleteTutorAvailability(Integer id) {
        tutorAvailabilityRepository.deleteById(id);
    }
}