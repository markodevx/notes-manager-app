package com.markodev.notesapp.controller;

import com.markodev.notesapp.dto.admin.SettingResponse;
import com.markodev.notesapp.dto.admin.UpdateSettingRequest;
import com.markodev.notesapp.service.SettingsService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/settings")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminSettingsController {

    private final SettingsService settingsService;

    @GetMapping
    public ResponseEntity<List<SettingResponse>> getAllSettings() {
        return ResponseEntity.ok(settingsService.getAllSettings());
    }

    @PutMapping("/{id}")
    public ResponseEntity<SettingResponse> updateSetting(
            @PathVariable Long id,
            @Valid @RequestBody UpdateSettingRequest request
    ) {
        return ResponseEntity.ok(settingsService.updateSetting(id, request));
    }
}