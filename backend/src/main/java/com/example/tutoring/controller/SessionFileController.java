package com.example.tutoring.controller;

import com.example.tutoring.entity.SessionFile;
import com.example.tutoring.service.SessionFileService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/session-files")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class SessionFileController {

    private final SessionFileService sessionFileService;

    @GetMapping
    public List<SessionFile> getAllSessionFiles() {
        return sessionFileService.getAllSessionFiles();
    }

    @GetMapping("/{id}")
    public SessionFile getSessionFileById(@PathVariable Integer id) {
        return sessionFileService.getSessionFileById(id);
    }

    @PostMapping
    public SessionFile createSessionFile(@RequestBody SessionFile sessionFile) {
        return sessionFileService.createSessionFile(sessionFile);
    }

    @PutMapping("/{id}")
    public SessionFile updateSessionFile(@PathVariable Integer id, @RequestBody SessionFile sessionFile) {
        return sessionFileService.updateSessionFile(id, sessionFile);
    }

    @DeleteMapping("/{id}")
    public void deleteSessionFile(@PathVariable Integer id) {
        sessionFileService.deleteSessionFile(id);
    }
}