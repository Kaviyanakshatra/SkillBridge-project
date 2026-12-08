package com.example.SkillBridge.service;

import com.example.SkillBridge.model.MentorRequest;
import com.example.SkillBridge.repository.MentorRequestRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MentorRequestService {

    private final MentorRequestRepository mentorRequestRepository;

    public MentorRequestService(MentorRequestRepository mentorRequestRepository) {
        this.mentorRequestRepository = mentorRequestRepository;
    }

    // Send Mentorship Request
    public MentorRequest sendRequest(MentorRequest request) {
        request.setStatus("PENDING");
        return mentorRequestRepository.save(request);
    }

    // Get All Requests
    public List<MentorRequest> getAllRequests() {
        return mentorRequestRepository.findAll();
    }

    // Get Requests by Student ID
    public List<MentorRequest> getRequestsByStudent(Long studentId) {
        return mentorRequestRepository.findByStudentId(studentId);
    }
    // Cancel Mentorship Request
    public void cancelRequest(Long id) {
        mentorRequestRepository.deleteById(id);
    }
    public MentorRequest updateRequestStatus(Long id, String status) {

        MentorRequest request = mentorRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found!"));

        if (!status.equals("APPROVED") && !status.equals("REJECTED")) {
            throw new RuntimeException("Invalid status!");
        }

        request.setStatus(status);

        return mentorRequestRepository.save(request);
    }
}
