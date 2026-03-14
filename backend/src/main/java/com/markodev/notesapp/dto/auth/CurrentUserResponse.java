package com.markodev.notesapp.dto.auth;

import com.markodev.notesapp.model.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class CurrentUserResponse {
    private final Long userId;
    private final String username;
    private final Role role;
}