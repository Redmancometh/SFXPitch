package com.redman.sfxpitch.auth;

public record SessionResponse(
        boolean authenticated,
        String username,
        String displayName,
        String role
) {

    public static SessionResponse authenticated(SessionUser user) {
        return new SessionResponse(true, user.username(), user.displayName(), user.role());
    }

    public static SessionResponse anonymous() {
        return new SessionResponse(false, null, null, null);
    }
}
