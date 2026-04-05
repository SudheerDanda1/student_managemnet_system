package com.studentmanagement.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class AttendanceRequest {
    private Long studentId;
    private LocalDate date;
    private String status;
    private String subject;
}
