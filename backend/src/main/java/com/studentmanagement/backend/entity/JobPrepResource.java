package com.studentmanagement.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "job_prep_resources")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobPrepResource {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String category; // e.g., "DSA", "Core Subject"
    private String title;
    private String link;
    
    @Column(length = 1000)
    private String description;
}
