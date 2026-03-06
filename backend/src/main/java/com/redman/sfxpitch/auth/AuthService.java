package com.redman.sfxpitch.auth;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    public static final String SESSION_USER_KEY = "sfxpitch.sessionUser";

    private final UserStore userStore;
    private final PasswordHasher passwordHasher;

    public AuthService(UserStore userStore, PasswordHasher passwordHasher) {
        this.userStore = userStore;
        this.passwordHasher = passwordHasher;
    }

    public SessionResponse login(LoginRequest loginRequest, HttpServletRequest request) {
        UserStore.StoredUser storedUser = userStore.findByUsername(loginRequest.username())
                .filter(user -> passwordHasher.matches(loginRequest.password(), user.passwordHash()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password"));

        HttpSession existingSession = request.getSession(false);
        if (existingSession != null) {
            existingSession.invalidate();
        }

        HttpSession session = request.getSession(true);
        request.changeSessionId();

        SessionUser sessionUser = toSessionUser(storedUser);

        session.setAttribute(SESSION_USER_KEY, sessionUser);
        return SessionResponse.authenticated(sessionUser);
    }

    public SessionResponse currentSession(HttpServletRequest request) {
        return findSessionUser(request)
                .map(SessionResponse::authenticated)
                .orElseGet(SessionResponse::anonymous);
    }

    public SessionUser requireAuthenticatedUser(HttpServletRequest request) {
        return findSessionUser(request)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required"));
    }

    public void logout(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
        }
    }

    private java.util.Optional<SessionUser> findSessionUser(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null) {
            return java.util.Optional.empty();
        }

        Object sessionUser = session.getAttribute(SESSION_USER_KEY);
        if (sessionUser instanceof SessionUser authenticatedUser) {
            return userStore.findByUsername(authenticatedUser.username())
                    .map(this::toSessionUser)
                    .map(currentUser -> {
                        session.setAttribute(SESSION_USER_KEY, currentUser);
                        return currentUser;
                    })
                    .or(() -> {
                        session.invalidate();
                        return java.util.Optional.empty();
                    });
        }

        return java.util.Optional.empty();
    }

    private SessionUser toSessionUser(UserStore.StoredUser storedUser) {
        return new SessionUser(
                storedUser.username(),
                storedUser.displayName() == null || storedUser.displayName().isBlank()
                        ? storedUser.username()
                        : storedUser.displayName(),
                storedUser.role() == null || storedUser.role().isBlank()
                        ? "viewer"
                        : storedUser.role()
        );
    }
}
