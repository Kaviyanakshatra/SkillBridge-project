package com.example.SkillBridge.repository;

import com.example.SkillBridge.model.MentorRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MentorRequestRepository extends JpaRepository<MentorRequest, Long> {

    List<MentorRequest> findByStudentId(Long studentId);

}
