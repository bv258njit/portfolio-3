package com.nikhil.portfolio.service;

import com.nikhil.portfolio.model.ContactRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${email.to}")
    private String emailTo;

    @Value("${spring.mail.username}")
    private String emailFrom;

    public void sendContactEmail(ContactRequest req) {
        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setFrom(emailFrom);
            msg.setTo(emailTo);
            msg.setReplyTo(req.getEmail());
            msg.setSubject("📬 Portfolio Contact: " + req.getName()
                    + (req.getCompany() != null && !req.getCompany().isBlank()
                       ? " @ " + req.getCompany() : ""));
            msg.setText(buildEmailBody(req));
            mailSender.send(msg);
            log.info("Contact email sent from {} ({})", req.getName(), req.getEmail());
        } catch (Exception e) {
            log.error("Failed to send contact email: {}", e.getMessage());
            throw new RuntimeException("Email sending failed", e);
        }
    }

    private String buildEmailBody(ContactRequest req) {
        return """
               ╔══════════════════════════════════════════╗
               ║      NEW PORTFOLIO CONTACT MESSAGE       ║
               ╚══════════════════════════════════════════╝

               👤 Name     : %s
               🏢 Company  : %s
               📧 Email    : %s

               ─────────────────────────────────────────
               💬 Message:
               %s
               ─────────────────────────────────────────

               → Reply directly to this email to respond.
               → Sent from nikhilvinnakota.dev portfolio
               """.formatted(
                req.getName(),
                req.getCompany() != null && !req.getCompany().isBlank() ? req.getCompany() : "N/A",
                req.getEmail(),
                req.getMessage()
        );
    }
}
