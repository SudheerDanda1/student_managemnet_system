package com.studentmanagement.backend.controller;

import com.studentmanagement.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private FeesRepository feesRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/summary")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    public ResponseEntity<?> getDashboardSummary() {
        Map<String, Object> summary = new HashMap<>();
        summary.put("totalStudents", studentRepository.count());
        summary.put("totalFaculty", userRepository.countByRole("Faculty"));
        
        long totalFees = feesRepository.findAll().stream()
                .filter(f -> "Paid".equalsIgnoreCase(f.getStatus()))
                .mapToLong(f -> f.getAmount().longValue())
                .sum();
        summary.put("collectedFees", totalFees);

        Map<String, Object> attendance = new HashMap<>();
        long totalExpected = studentRepository.count();
        long presentToday = attendanceRepository.findAll().stream()
                .filter(a -> "Present".equalsIgnoreCase(a.getStatus()))
                .count();
        attendance.put("present", presentToday);
        attendance.put("totalExpected", totalExpected);
        summary.put("todaysAttendance", attendance);

        return ResponseEntity.ok(summary);
    }
}
