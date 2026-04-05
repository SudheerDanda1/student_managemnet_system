package com.studentmanagement.backend.dto;

import lombok.Data;

@Data
public class FeeRequest {
    private Long studentId;
    private Double amount;
}
