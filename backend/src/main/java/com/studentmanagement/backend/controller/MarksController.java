package com.studentmanagement.backend.controller;

import com.studentmanagement.backend.dto.MarksRequest;
import com.studentmanagement.backend.entity.Marks;
import com.studentmanagement.backend.entity.Student;
import com.studentmanagement.backend.repository.MarksRepository;
import com.studentmanagement.backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
@CrossOrigin(origins = "*")
public class MarksController {

    @Autowired
    private MarksRepository marksRepository;

    @Autowired
    private StudentRepository studentRepository;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    public ResponseEntity<?> addMarks(@RequestBody MarksRequest request) {
        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Marks marks = new Marks();
        marks.setStudent(student);
        marks.setSubject(request.getSubject());
        marks.setType(request.getType());
        marks.setMarks(request.getMarks());

        Marks saved = marksRepository.save(marks);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY', 'STUDENT')")
    public List<Marks> getStudentMarks(@PathVariable Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }
}
