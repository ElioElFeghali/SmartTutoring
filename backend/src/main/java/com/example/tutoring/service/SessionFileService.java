package com.example.tutoring.service;

import com.example.tutoring.entity.SessionFile;
import com.example.tutoring.repository.SessionFileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SessionFileService {

    private final SessionFileRepository sessionFileRepository;

    public List<SessionFile> getAllSessionFiles() {
        return sessionFileRepository.findAll();
    }

    public SessionFile getSessionFileById(Integer id) {
        return sessionFileRepository.findById(id).orElse(null);
    }

    public SessionFile createSessionFile(SessionFile sessionFile) {
        return sessionFileRepository.save(sessionFile);
    }

    public SessionFile updateSessionFile(Integer id, SessionFile updatedSessionFile) {
        updatedSessionFile.setFileID(id);
        return sessionFileRepository.save(updatedSessionFile);
    }

    public void deleteSessionFile(Integer id) {
        sessionFileRepository.deleteById(id);
    }
}