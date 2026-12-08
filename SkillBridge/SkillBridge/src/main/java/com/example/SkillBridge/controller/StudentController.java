package com.example.SkillBridge.controller;

import com.example.SkillBridge.model.Student;
import com.example.SkillBridge.service.StudentService;
import org.springframework.web.bind.annotation.*;
import com.example.SkillBridge.dto.LoginRequest;
import com.example.SkillBridge.dto.StudentResponse;
import com.example.SkillBridge.dto.StudentMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://skillbridge-project-production.up.railway.app"
})
public class StudentController {
    private final StudentService s1;
        //constuctor
    public StudentController(StudentService s1){
        this.s1=s1;
    }
    //Add student
    @PostMapping
    public ResponseEntity<StudentResponse> addStudent(
            @Valid @RequestBody Student student) {

        Student savedStudent = s1.addStudent(student);

        return new ResponseEntity<>(
                StudentMapper.toStudentResponse(savedStudent),
                HttpStatus.CREATED
        );
    }
    //get all student
    @GetMapping
    public ResponseEntity<List<StudentResponse>> getAllStudents() {

        List<StudentResponse> students = s1.getAllStudents()
                .stream()
                .map(StudentMapper::toStudentResponse)
                .toList();

        return ResponseEntity.ok(students);
    }
    //update student
    @PutMapping("/{id}")
    public ResponseEntity<StudentResponse> updateStudent(
            @PathVariable Long id,
           @Valid @RequestBody Student student) {

        Student updatedStudent = s1.updateStudent(id, student);

        return ResponseEntity.ok(
                StudentMapper.toStudentResponse(updatedStudent)
        );
    }
    @PostMapping("/test")
    public String testPhone(@RequestBody Student student) {
        return "Phone received: " + student.getPhone();
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {

        s1.deleteStudent(id);

        return ResponseEntity.noContent().build();
    }
    @PostMapping("/login")
    public ResponseEntity<StudentResponse> loginStudent(
            @Valid @RequestBody LoginRequest loginRequest) {

        Student student = s1.loginStudent(
                loginRequest.getEmail(),
                loginRequest.getPassword()
        );

        return ResponseEntity.ok(
                StudentMapper.toStudentResponse(student)
        );
    }



}
