package com.nikhil.portfolio.controller;

import com.nikhil.portfolio.model.ContactRequest;
import com.nikhil.portfolio.service.EmailService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ContactController {

    private final EmailService emailService;

    /** Health-check – Render.com uses this to verify the service is up */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "ok", "service", "portfolio-backend"));
    }

    /** Contact form submission */
    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> contact(
            @Valid @RequestBody ContactRequest request) {
        emailService.sendContactEmail(request);
        return ResponseEntity.ok(Map.of(
                "status", "success",
                "message", "Message sent! Nikhil will get back to you shortly."
        ));
    }
}
