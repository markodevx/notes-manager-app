package com.markodev.notesapp.dto.admin;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
@AllArgsConstructor
public class ActivityLogResponse {
    private final Long id;
    private final Long userId;
    private final String username;
    private final Long noteId;
    private final String action;
    private final String details;
    private final LocalDateTime createdAt;
}