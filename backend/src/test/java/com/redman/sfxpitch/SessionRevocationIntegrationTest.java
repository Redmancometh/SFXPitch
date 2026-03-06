package com.redman.sfxpitch;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.nio.file.Files;
import java.nio.file.Path;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class SessionRevocationIntegrationTest {

    private static final String SEEDED_USER_CATALOG = """
            {
              "users": [
                {
                  "username": "reviewer",
                  "displayName": "Reviewer",
                  "role": "admin",
                  "enabled": true,
                  "passwordHash": "pbkdf2$sha256$1000$c2Z4cGl0Y2gtdGVzdC1zYQ==$49z0R7mgAuyYvFpvGz06qTTNMaMC0MtSuH/psp2H6YY="
                }
              ]
            }
            """;

    private static final String EMPTY_USER_CATALOG = """
            {
              "users": []
            }
            """;

    private static final Path USERS_FILE;

    static {
        try {
            USERS_FILE = Files.createTempFile("sfxpitch-users", ".json");
        } catch (Exception exception) {
            throw new ExceptionInInitializerError(exception);
        }
    }

    @DynamicPropertySource
    static void registerProperties(DynamicPropertyRegistry registry) {
        registry.add("sfxpitch.auth.users-file", () -> USERS_FILE.toUri().toString());
    }

    @Autowired
    private MockMvc mockMvc;

    @BeforeEach
    void resetCatalog() throws Exception {
        Files.writeString(USERS_FILE, SEEDED_USER_CATALOG);
    }

    @Test
    void revokedUserLosesSessionAccessImmediately() throws Exception {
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
                .andReturn();

        MockHttpSession session = (MockHttpSession) loginResult.getRequest().getSession(false);

        Files.writeString(USERS_FILE, EMPTY_USER_CATALOG);

        mockMvc.perform(get("/api/auth/session").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(false));

        mockMvc.perform(get("/api/presentation/content").session(session))
                .andExpect(status().isUnauthorized());
    }
}
