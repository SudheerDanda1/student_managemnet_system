package com.studentmanagement.backend.controller;

import com.studentmanagement.backend.dto.FeeRequest;
import com.studentmanagement.backend.entity.Fees;
import com.studentmanagement.backend.entity.Student;
import com.studentmanagement.backend.repository.FeesRepository;
import com.studentmanagement.backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/fees")
@CrossOrigin(origins = "*")
public class FeesController {

    @Autowired
    private FeesRepository feesRepository;

    @Autowired
    private StudentRepository studentRepository;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> addFee(@RequestBody FeeRequest request) {
        if (request == null || request.getStudentId() == null) {
            return ResponseEntity.badRequest().body("Student ID is required");
        }
        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Fees fee = new Fees();
        fee.setStudent(student);
        fee.setAmount(request.getAmount());
        fee.setStatus("Pending");
        fee.setDate(LocalDate.now());

        Fees saved = feesRepository.save(fee);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/pay/{feeId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STUDENT')")
    public ResponseEntity<?> payFee(@PathVariable Long feeId) {
        if (feeId == null) {
             return ResponseEntity.badRequest().build();
        }
        Fees fee = feesRepository.findById(feeId)
                .orElseThrow(() -> new RuntimeException("Fee record not found"));
        
        fee.setStatus("Paid");
        fee.setDate(LocalDate.now());

        Fees updated = feesRepository.save(fee);
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STUDENT')")
    public List<Fees> getStudentFees(@PathVariable Long studentId) {
        return feesRepository.findByStudentId(studentId);
    }
}
