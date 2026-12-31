package com.example.tutoring.repository;

import com.example.tutoring.entity.TutoringSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;


@Repository
public interface TutoringSessionRepository extends JpaRepository<TutoringSession, Integer> {

    @Query(value = "SELECT * FROM V_SESSION_DETAILS", nativeQuery = true)
    List < Map < String, Object > > findAllSessionDetails();



}