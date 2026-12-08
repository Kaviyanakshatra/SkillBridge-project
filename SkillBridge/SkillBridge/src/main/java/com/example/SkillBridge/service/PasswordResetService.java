
package com.example.SkillBridge.service;

import com.example.SkillBridge.model.PasswordResetToken;
import com.example.SkillBridge.model.Student;
import com.example.SkillBridge.repository.PasswordResetTokenRepository;
import com.example.SkillBridge.repository.StudentRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;

@Service
public class PasswordResetService {

    private final StudentRepository studentRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JavaMailSender mailSender;

    private final SecureRandom secureRandom = new SecureRandom();

    @Value("${app.frontend-url:http://localhost:5173}")
    private String frontendUrl;

    public PasswordResetService(
            StudentRepository studentRepository,
            PasswordResetTokenRepository tokenRepository,
            BCryptPasswordEncoder passwordEncoder,
            JavaMailSender mailSender) {

        this.studentRepository = studentRepository;
        this.tokenRepository = tokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.mailSender = mailSender;
    }

    // Generate secure random token
    private String generateToken() {
        byte[] randomBytes = new byte[32];
        secureRandom.nextBytes(randomBytes);

        return Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);
    }

    // Hash token using SHA-256
    private String hashToken(String token) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(token.getBytes());

            return Base64.getEncoder().encodeToString(hash);

        } catch (Exception e) {
            throw new RuntimeException("Unable to process reset token!");
        }
    }

    // Send password reset email
    @Transactional
    public void sendResetLink(String email) {

        studentRepository.findByEmail(email).ifPresent(student -> {

            // Remove previous reset tokens
            tokenRepository.deleteByStudent_Id(student.getId());

            // Generate new token
            String token = generateToken();

            PasswordResetToken resetToken = new PasswordResetToken();
            resetToken.setTokenHash(hashToken(token));
            resetToken.setStudent(student);
            resetToken.setExpiryDate(LocalDateTime.now().plusMinutes(15));
            resetToken.setUsed(false);

            tokenRepository.save(resetToken);

            // Create reset link
            String resetLink = frontendUrl
                    + "/reset-password?token=" + token;

            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(student.getEmail());
            message.setSubject("SkillBridge - Password Reset");
            message.setText(
                    "Hello " + student.getName() + ",\n\n"
                            + "Click the link below to reset your password:\n\n"
                            + resetLink + "\n\n"
                            + "This link expires in 15 minutes.\n"
                            + "If you did not request this, ignore this email."
            );

            mailSender.send(message);
        });
    }

    // Verify token and update password
    @Transactional
    public void resetPassword(String token, String newPassword) {

        if (token == null || token.isBlank()) {
            throw new RuntimeException("Invalid or expired reset link!");
        }

        if (newPassword == null || newPassword.length() < 8) {
            throw new RuntimeException(
                    "Password must contain at least 8 characters!"
            );
        }

        String tokenHash = hashToken(token);

        PasswordResetToken resetToken = tokenRepository
                .findByTokenHash(tokenHash)
                .orElseThrow(() -> new RuntimeException(
                        "Invalid or expired reset link!"
                ));

        if (resetToken.isUsed()
                || resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {

            throw new RuntimeException("Invalid or expired reset link!");
        }

        Student student = resetToken.getStudent();

        student.setPassword(passwordEncoder.encode(newPassword));
        studentRepository.save(student);

        // Prevent token reuse
        resetToken.setUsed(true);
        tokenRepository.save(resetToken);
    }
}