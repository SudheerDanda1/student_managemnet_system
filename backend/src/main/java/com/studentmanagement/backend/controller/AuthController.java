package com.studentmanagement.backend.controller;

import com.studentmanagement.backend.dto.AuthResponse;
import com.studentmanagement.backend.dto.LoginRequest;
import com.studentmanagement.backend.dto.RegisterRequest;
import com.studentmanagement.backend.entity.Student;
import com.studentmanagement.backend.entity.User;
import com.studentmanagement.backend.repository.StudentRepository;
import com.studentmanagement.backend.repository.UserRepository;
import com.studentmanagement.backend.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest signUpRequest) {
        if (userRepository.existsByUsername(signUpRequest.getEmail())) {
            return new ResponseEntity<>("Email is already taken!", HttpStatus.BAD_REQUEST);
        }

        User user = new User();
        user.setUsername(signUpRequest.getEmail());
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setRole(signUpRequest.getRole());

        User result = userRepository.save(user);

        if ("Student".equalsIgnoreCase(signUpRequest.getRole())) {
            Student student = new Student();
            student.setEmail(signUpRequest.getEmail());
            student.setName(signUpRequest.getFullName());
            student.setCourse(signUpRequest.getCourse());
            studentRepository.save(student);
        }

        Authentication dummyAuth = new UsernamePasswordAuthenticationToken(user.getUsername(), user.getPassword(), java.util.Collections.singleton(new org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_" + user.getRole().toUpperCase())));

        String jwt = tokenProvider.generateToken(dummyAuth);

        return ResponseEntity.ok(new AuthResponse(result.getId(), result.getUsername(), result.getRole(), jwt));
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        User user = userRepository.findByUsername(loginRequest.getEmail()).orElseThrow();
        
        return ResponseEntity.ok(new AuthResponse(user.getId(), user.getUsername(), user.getRole(), jwt));
    }
}
