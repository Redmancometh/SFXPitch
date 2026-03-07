package com.redman.sfxpitch;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = "sfxpitch.auth.users-file=classpath:config/users.json")
class AuthFlowIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void sessionEndpointReturnsAnonymousStateWhenNoSessionExists() throws Exception {
        mockMvc.perform(get("/api/auth/session"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(false));
    }

    @Test
    void protectedPresentationContentRequiresLogin() throws Exception {
        mockMvc.perform(get("/api/presentation/content"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void loginCreatesSessionThatCanReadPresentationContent() throws Exception {
        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType("application/json")
                        .content("""
                                {
                                  "username": "reviewer",
                                  "password": "review-pass-123"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(true))
                .andExpect(jsonPath("$.username").value("reviewer"))
                .andReturn();

        MockHttpSession session = (MockHttpSession) loginResult.getRequest().getSession(false);

        mockMvc.perform(get("/api/presentation/content").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.pitch.navItems[0].label").value("Pitch"))
                .andExpect(jsonPath("$.pitch.navItems[0].to").value("/pitch"))
                .andExpect(jsonPath("$.pitch.executivePitchSlides[0].id").value("roadmap"))
                .andExpect(jsonPath("$.pitch.executivePitchSlides[1].id").value("who-we-are"))
                .andExpect(jsonPath("$.modules.moduleBlueprint[0].id").value("M01"));
    }
}
