package com.markodev.notesapp.mapper;

import com.markodev.notesapp.dto.note.NoteResponse;
import com.markodev.notesapp.model.Note;
import org.springframework.stereotype.Component;

@Component
public class NoteMapper {

    public NoteResponse toResponse(Note note) {
        return NoteResponse.builder()
                .id(note.getId())
                .title(note.getTitle())
                .description(note.getDescription())
                .color(note.getColor())
                .priority(note.getPriority())
                .dateFrom(note.getDateFrom())
                .dateTo(note.getDateTo())
                .createdAt(note.getCreatedAt())
                .updatedAt(note.getUpdatedAt())
                .build();
    }
}