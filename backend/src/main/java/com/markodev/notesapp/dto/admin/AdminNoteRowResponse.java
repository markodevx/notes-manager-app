package com.markodev.notesapp.dto.admin;

import com.markodev.notesapp.model.Priority;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Builder
@AllArgsConstructor
public class AdminNoteRowResponse {
    private final Long id;
    private final Long userId;
    private final String username;
    private final String title;
    private final String color;
    private final Priority priority;
    private final LocalDate dateFrom;
    private final LocalDate dateTo;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;
}