package com.markodev.notesapp.controller;

import com.markodev.notesapp.dto.admin.ActivityLogsPageResponse;
import com.markodev.notesapp.dto.admin.AdminNotesPageResponse;
import com.markodev.notesapp.dto.note.NoteResponse;
import com.markodev.notesapp.dto.note.NoteUpdateRequest;
import com.markodev.notesapp.service.AdminService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/notes")
    public ResponseEntity<AdminNotesPageResponse> getAllNotes(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "updated") String sortBy,
            @RequestParam(required = false) String search
    ) {
        return ResponseEntity.ok(adminService.getAllNotes(page, size, sortBy, search));
    }

    @GetMapping("/notes/{id}")
    public ResponseEntity<NoteResponse> getNoteById(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.getNoteById(id));
    }

    @PutMapping("/notes/{id}")
    public ResponseEntity<NoteResponse> updateNote(
            @PathVariable Long id,
            @Valid @RequestBody NoteUpdateRequest request
    ) {
        return ResponseEntity.ok(adminService.updateNote(id, request));
    }

    @DeleteMapping("/notes/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        adminService.deleteNote(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/logs")
    public ResponseEntity<ActivityLogsPageResponse> getLogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return ResponseEntity.ok(adminService.getLogs(page, size));
    }
}