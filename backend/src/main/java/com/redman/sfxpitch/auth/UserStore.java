package com.redman.sfxpitch.auth;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.List;
import java.util.Optional;

@Component
public class UserStore {

    private final ObjectMapper objectMapper;
    private final ResourceLoader resourceLoader;
    private final String usersFile;

    public UserStore(
            ObjectMapper objectMapper,
            ResourceLoader resourceLoader,
            @Value("${sfxpitch.auth.users-file}") String usersFile
    ) {
        this.objectMapper = objectMapper;
        this.resourceLoader = resourceLoader;
        this.usersFile = usersFile;
    }

    public Optional<StoredUser> findByUsername(String username) {
        return loadCatalog().users().stream()
                .filter(StoredUser::isEnabled)
                .filter(user -> user.username() != null)
                .filter(user -> user.username().equalsIgnoreCase(username))
                .findFirst();
    }

    private UserCatalog loadCatalog() {
        Resource resource = resourceLoader.getResource(usersFile);

        if (!resource.exists()) {
            return new UserCatalog(List.of());
        }

        try (InputStream inputStream = resource.getInputStream()) {
            UserCatalog catalog = objectMapper.readValue(inputStream, UserCatalog.class);
            return catalog.users() == null ? new UserCatalog(List.of()) : catalog;
        } catch (Exception exception) {
            throw new IllegalStateException("Unable to load users from " + usersFile, exception);
        }
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record UserCatalog(List<StoredUser> users) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record StoredUser(
            String username,
            String displayName,
            String role,
            String passwordHash,
            Boolean enabled
    ) {
        public boolean isEnabled() {
            return enabled == null || enabled;
        }
    }
}
