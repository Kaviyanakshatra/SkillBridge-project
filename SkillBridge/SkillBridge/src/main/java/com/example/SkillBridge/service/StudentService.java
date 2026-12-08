package com.example.SkillBridge.service;

import com.example.SkillBridge.model.Student;
import com.example.SkillBridge.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class StudentService {
    private final StudentRepository s1;
    private final BCryptPasswordEncoder passwordEncoder;

    //consturctor

    public StudentService(StudentRepository s1,
                          BCryptPasswordEncoder passwordEncoder) {
        this.s1 = s1;
        this.passwordEncoder = passwordEncoder;
    }
    //Add student
    public Student addStudent(Student student) {

        if (s1.findByEmail(student.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered!");
        }

        String encodedPassword = passwordEncoder.encode(student.getPassword());

        student.setPassword(encodedPassword);

        return s1.save(student);
    }
    //get all student
    public List<Student> getAllStudents(){
        return s1.findAll();
    }
    public Student loginStudent(String email, String password) {

        Student student = s1.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Email not found!"));

        if (!passwordEncoder.matches(password, student.getPassword())) {
            throw new RuntimeException("Invalid password!");
        }

        return student;
    }
    //update student

    public Student updateStudent(Long id, Student student) {

        Student oldStudent = s1.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found with ID: " + id
                ));

        oldStudent.setName(student.getName());
        oldStudent.setEmail(student.getEmail());
        oldStudent.setPassword(
                passwordEncoder.encode(student.getPassword())
        );
        oldStudent.setPhone(student.getPhone());

        return s1.save(oldStudent);
    }
    public void deleteStudent(Long id) {
        Student student = s1.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found with ID: " + id
                ));

        s1.delete(student);
    }
}
