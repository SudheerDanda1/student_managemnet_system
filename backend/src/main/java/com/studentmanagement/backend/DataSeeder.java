package com.studentmanagement.backend;

import com.studentmanagement.backend.entity.*;
import com.studentmanagement.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private FeesRepository feesRepository;

    @Autowired
    private MarksRepository marksRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // Seed Admin
            User admin = new User();
            admin.setUsername("admin@school.edu");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("Admin");
            userRepository.save(admin);

            // Seed Faculty
            User faculty = new User();
            faculty.setUsername("faculty@school.edu");
            faculty.setPassword(passwordEncoder.encode("faculty123"));
            faculty.setRole("Faculty");
            userRepository.save(faculty);

            // Seed Student User
            User studentUser = new User();
            studentUser.setUsername("student@school.edu");
            studentUser.setPassword(passwordEncoder.encode("student123"));
            studentUser.setRole("Student");
            userRepository.save(studentUser);

            // Seed Student Profile
            Student student = new Student();
            student.setEmail("student@school.edu");
            student.setName("Sudheer Kumar");
            student.setRollNumber("STD001");
            student.setCourse("Computer Science & Engineering");
            student.setPhone("9876543210");
            student.setAddress("Bangalore, India");
            student = studentRepository.save(student);

            // Seed Attendance
            Attendance att1 = new Attendance();
            att1.setStudent(student);
            att1.setDate(LocalDate.now().minusDays(1));
            att1.setStatus("Present");
            att1.setSubject("Computer Science 101");
            attendanceRepository.save(att1);

            Attendance att2 = new Attendance();
            att2.setStudent(student);
            att2.setDate(LocalDate.now());
            att2.setStatus("Present");
            att2.setSubject("Data Structures & Algorithms");
            attendanceRepository.save(att2);

            // Seed Fees
            Fees fee = new Fees();
            fee.setStudent(student);
            fee.setAmount(50000.0);
            fee.setStatus("Paid");
            fee.setDate(LocalDate.now().minusMonths(1));
            feesRepository.save(fee);

            Fees feePending = new Fees();
            feePending.setStudent(student);
            feePending.setAmount(25000.0);
            feePending.setStatus("Pending");
            feePending.setDate(LocalDate.now());
            feesRepository.save(feePending);

            // Seed Marks
            Marks mark1 = new Marks();
            mark1.setStudent(student);
            mark1.setSubject("Java programming");
            mark1.setMarks(95.0);
            marksRepository.save(mark1);

            System.out.println("Database seeded successfully with full records!");
        }
    }
}
