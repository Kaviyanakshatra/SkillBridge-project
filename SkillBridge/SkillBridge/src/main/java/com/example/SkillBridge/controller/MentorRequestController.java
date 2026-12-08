
package com.example.SkillBridge.controller;

import com.example.SkillBridge.model.MentorRequest;
import com.example.SkillBridge.service.MentorRequestService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/mentor-requests")
@CrossOrigin(origins = "http://localhost:5173")
public class MentorRequestController {

    private final MentorRequestService mentorRequestService;

    public MentorRequestController(MentorRequestService mentorRequestService) {
        this.mentorRequestService = mentorRequestService;
    }

    // Send Mentor Request
    @PostMapping
    public MentorRequest sendRequest(@RequestBody MentorRequest request) {
        return mentorRequestService.sendRequest(request);
    }

    // Get All Requests
    @GetMapping
    public List<MentorRequest> getAllRequests() {
        return mentorRequestService.getAllRequests();
    }

    // Get Requests by Student ID
    @GetMapping("/student/{studentId}")
    public List<MentorRequest> getRequestsByStudent(
            @PathVariable Long studentId) {
        return mentorRequestService.getRequestsByStudent(studentId);
    }

    // Cancel Request
    @DeleteMapping("/{id}")
    public String cancelRequest(@PathVariable Long id) {
        mentorRequestService.cancelRequest(id);
        return "Request cancelled successfully!";
    }

    // Approve or Reject Request
    @PutMapping("/{id}/status")
    public MentorRequest updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return mentorRequestService.updateRequestStatus(id, status);
    }
}
