package com.studentmanagement.backend.dto;

import lombok.Data;

@Data
public class MarksRequest {
    private Long studentId;
    private String subject;
    private String type;
    private Double marks;
}
