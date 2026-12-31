package com.example.tutoring.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "SESSION_FILE")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SessionFile {

    @Id
    @Column(name = "fileID")
    private Integer fileID;

    @Column(name = "fileName", nullable = false)
    private String fileName;

    @Column(name = "fileURL", nullable = false)
    private String fileURL;

    @Column(name = "sessionID", nullable = false)
    private Integer sessionID;
}