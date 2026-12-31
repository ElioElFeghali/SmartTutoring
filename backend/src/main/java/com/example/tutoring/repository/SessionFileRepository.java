package com.example.tutoring.repository;

import com.example.tutoring.entity.SessionFile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SessionFileRepository extends JpaRepository<SessionFile, Integer> {
}