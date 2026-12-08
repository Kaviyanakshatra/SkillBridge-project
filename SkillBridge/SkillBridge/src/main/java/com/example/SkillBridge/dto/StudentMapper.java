package com.example.SkillBridge.dto;

import com.example.SkillBridge.model.Student;

public class StudentMapper {

    public static StudentResponse toStudentResponse(Student student) {

        return new StudentResponse(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getPhone()
        );
    }
}
