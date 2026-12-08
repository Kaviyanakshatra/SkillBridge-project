package com.example.SkillBridge.service;

import com.example.SkillBridge.model.Mentor;
import com.example.SkillBridge.repository.MentorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MentorService {

    private final MentorRepository mentorRepository;

    public MentorService(MentorRepository mentorRepository) {
        this.mentorRepository = mentorRepository;
    }

    // Add Mentor
    public Mentor addMentor(Mentor mentor) {
        return mentorRepository.save(mentor);
    }

    // Get All Mentors
    public List<Mentor> getAllMentors() {
        return mentorRepository.findAll();
    }

    // Delete Mentor
    public void deleteMentor(Long id) {
        mentorRepository.deleteById(id);
    }
}
