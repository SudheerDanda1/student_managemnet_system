package com.studentmanagement.backend.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String email;
    private String password;
    private String role;
    private String fullName;
    private String rollNumber;
    private String course;
}
