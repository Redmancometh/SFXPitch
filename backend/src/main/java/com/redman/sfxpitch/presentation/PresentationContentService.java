package com.redman.sfxpitch.presentation;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.InputStream;

@Service
public class PresentationContentService {

    private final JsonNode content;

    public PresentationContentService(ObjectMapper objectMapper) {
        try (InputStream inputStream = new ClassPathResource("presentation/presentation-content.json").getInputStream()) {
            this.content = objectMapper.readTree(inputStream);
        } catch (Exception exception) {
            throw new IllegalStateException("Unable to load presentation content", exception);
        }
    }

    public JsonNode getContent() {
        return content;
    }
}
