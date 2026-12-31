package com.example.tutoring.service;

import com.example.tutoring.entity.TutoringSession;
import com.example.tutoring.repository.TutoringSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TutoringSessionService {

    private final TutoringSessionRepository tutoringSessionRepository;

    public List<TutoringSession> getAllTutoringSessions() {
        return tutoringSessionRepository.findAll();
    }

    public TutoringSession getTutoringSessionById(Integer id) {
        return tutoringSessionRepository.findById(id).orElse(null);
    }

    public TutoringSession createTutoringSession(TutoringSession tutoringSession) {
        return tutoringSessionRepository.save(tutoringSession);
    }

    public TutoringSession updateTutoringSession(Integer id, TutoringSession updatedTutoringSession) {
        updatedTutoringSession.setSessionID(id);
        return tutoringSessionRepository.save(updatedTutoringSession);
    }

    public void deleteTutoringSession(Integer id) {
        tutoringSessionRepository.deleteById(id);
    }
}