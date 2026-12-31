package com.example.tutoring.repository;

import com.example.tutoring.entity.TutorAvailability;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TutorAvailabilityRepository extends JpaRepository<TutorAvailability, Integer> {
}