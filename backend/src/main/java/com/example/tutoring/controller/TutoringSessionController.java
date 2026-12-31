package com.example.tutoring.controller;

import com.example.tutoring.entity.TutoringSession;
import com.example.tutoring.service.TutoringSessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import com.example.tutoring.repository.TutoringSessionRepository;


import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class TutoringSessionController {

    private final TutoringSessionService tutoringSessionService;

    private final TutoringSessionRepository tutoringSessionRepository;

    @GetMapping
    public List<TutoringSession> getAllTutoringSessions() {
        return tutoringSessionService.getAllTutoringSessions();
    }

    @GetMapping("/{id}")
    public TutoringSession getTutoringSessionById(@PathVariable Integer id) {
        return tutoringSessionService.getTutoringSessionById(id);
    }

    @PostMapping
    public TutoringSession createTutoringSession(@RequestBody TutoringSession tutoringSession) {
        return tutoringSessionService.createTutoringSession(tutoringSession);
    }

    @PutMapping("/{id}")
    public TutoringSession updateTutoringSession(@PathVariable Integer id, @RequestBody TutoringSession tutoringSession) {
        return tutoringSessionService.updateTutoringSession(id, tutoringSession);
    }

    @DeleteMapping("/{id}")
    public void deleteTutoringSession(@PathVariable Integer id) {
        tutoringSessionService.deleteTutoringSession(id);
    }



    @GetMapping("/details")
    public List <Map< String, Object >> getAllSessionDetails() {

        return tutoringSessionRepository.findAllSessionDetails();
    }


}