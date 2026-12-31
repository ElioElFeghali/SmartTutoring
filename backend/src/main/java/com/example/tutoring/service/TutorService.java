package com.example.tutoring.service;

import com.example.tutoring.entity.Tutor;
import com.example.tutoring.repository.TutorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TutorService {

    private final TutorRepository tutorRepository;

    public List<Tutor> getAllTutors() {
        return tutorRepository.findAll();
    }

    public Tutor getTutorById(Integer id) {
        return tutorRepository.findById(id).orElse(null);
    }

    public Tutor createTutor(Tutor tutor) {
        return tutorRepository.save(tutor);
    }

    public Tutor updateTutor(Integer id, Tutor updatedTutor) {
        updatedTutor.setTutorID(id);
        return tutorRepository.save(updatedTutor);
    }

    public void deleteTutor(Integer id) {
        tutorRepository.deleteById(id);
    }
}