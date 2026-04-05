package com.studentmanagement.backend.controller;

import com.studentmanagement.backend.entity.JobPrepResource;
import com.studentmanagement.backend.repository.JobPrepResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/job-prep")
@CrossOrigin(origins = "*")
public class JobPrepResourceController {

    @Autowired
    private JobPrepResourceRepository repository;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY', 'STUDENT')")
    public List<JobPrepResource> getAllResources() {
        return repository.findAll();
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    public ResponseEntity<JobPrepResource> addResource(@RequestBody JobPrepResource resource) {
        JobPrepResource saved = repository.save(resource);
        return ResponseEntity.ok(saved);
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    public ResponseEntity<?> deleteResource(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
