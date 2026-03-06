package com.redman.sfxpitch.presentation;

import com.fasterxml.jackson.databind.JsonNode;
import com.redman.sfxpitch.auth.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/presentation")
public class PresentationController {

    private final AuthService authService;
    private final PresentationContentService presentationContentService;

    public PresentationController(AuthService authService, PresentationContentService presentationContentService) {
        this.authService = authService;
        this.presentationContentService = presentationContentService;
    }

    @GetMapping("/content")
    public JsonNode getContent(HttpServletRequest request) {
        authService.requireAuthenticatedUser(request);
        return presentationContentService.getContent();
    }
}
