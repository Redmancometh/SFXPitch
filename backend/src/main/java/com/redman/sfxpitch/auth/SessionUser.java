package com.redman.sfxpitch.auth;

import java.io.Serializable;

public record SessionUser(
        String username,
        String displayName,
        String role
) implements Serializable {
}
