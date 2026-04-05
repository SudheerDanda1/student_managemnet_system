package com.studentmanagement.backend.controller;

import com.studentmanagement.backend.entity.TimeTable;
import com.studentmanagement.backend.repository.TimeTableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/timetable")
@CrossOrigin(origins = "*")
public class TimeTableController {

    @Autowired
    private TimeTableRepository timeTableRepository;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY', 'STUDENT')")
    public List<TimeTable> getTimetable() {
        return timeTableRepository.findAll();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TimeTable> createTimeTableEntry(@RequestBody TimeTable entry) {
        TimeTable saved = timeTableRepository.save(entry);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteTimeTableEntry(@PathVariable Long id) {
        timeTableRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
