package com.example.SkillBridge.service;

import com.example.SkillBridge.model.Skill;
import com.example.SkillBridge.repository.SkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    // Add Skill
    public Skill addSkill(Skill skill) {
        return skillRepository.save(skill);
    }

    // Get All Skills
    public List<Skill> getAllSkills() {
        return skillRepository.findAll();
    }

    // Get Skill By ID
    public Skill getSkillById(Long id) {
        return skillRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Skill not found!"));
    }

    // Update Skill
    public Skill updateSkill(Long id, Skill updatedSkill) {
        Skill existingSkill = getSkillById(id);

        existingSkill.setSkillName(updatedSkill.getSkillName());
        existingSkill.setDescription(updatedSkill.getDescription());
        existingSkill.setCategory(updatedSkill.getCategory());

        return skillRepository.save(existingSkill);
    }

    // Delete Skill
    public void deleteSkill(Long id) {
        Skill existingSkill = getSkillById(id);
        skillRepository.delete(existingSkill);
    }
}