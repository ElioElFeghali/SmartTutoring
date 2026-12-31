package com.example.tutoring.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalTime;

@Entity
@Table(name = "TUTOR_AVAILABILITY")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TutorAvailability {

    @Id
    @Column(name = "tutorAvailabilityID")
    private Integer tutorAvailabilityID;

    @Column(name = "day", nullable = false)
    private String day;

    @Column(name = "startTime", nullable = false)
    private LocalTime startTime;

    @Column(name = "endTime", nullable = false)
    private LocalTime endTime;

    @Column(name = "tutorID", nullable = false)
    private Integer tutorID;
}