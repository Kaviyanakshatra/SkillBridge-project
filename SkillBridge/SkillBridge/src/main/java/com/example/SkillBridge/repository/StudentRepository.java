package com.example.SkillBridge.repository;

import com.example.SkillBridge.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface StudentRepository extends JpaRepository<Student, Long> {Optional<Student> findByEmail(String email);
}
