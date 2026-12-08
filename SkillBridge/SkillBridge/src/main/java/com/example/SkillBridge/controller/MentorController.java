package com.example.SkillBridge.controller;

import com.example.SkillBridge.model.Mentor;
import com.example.SkillBridge.service.MentorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/mentors")
@CrossOrigin(origins = "http://localhost:5173")
public class MentorController {

    private final MentorService mentorService;

    public MentorController(MentorService mentorService) {
        this.mentorService = mentorService;
    }

    // Add Mentor
    @PostMapping
    public Mentor addMentor(@RequestBody Mentor mentor) {
        return mentorService.addMentor(mentor);
    }

    // Get All Mentors
    @GetMapping
    public List<Mentor> getAllMentors() {
        return mentorService.getAllMentors();
    }

    // Delete Mentor
    @DeleteMapping("/{id}")
    public String deleteMentor(@PathVariable Long id) {
        mentorService.deleteMentor(id);
        return "Mentor deleted successfully!";
    }
}
