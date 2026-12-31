package com.example.tutoring.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "COORDINATOR")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Coordinator {

    @Id
    @Column(name = "coordinatorID")
    private Integer coordinatorID;

    @Column(name = "cFName", nullable = false)
    private String cFName;

    @Column(name = "cLName", nullable = false)
    private String cLName;

    @Column(name = "departmentID", nullable = false)
    private Integer departmentID;
}