package com.markodev.notesapp.controller;

import com.markodev.notesapp.dto.common.PublicAppConfigResponse;
import com.markodev.notesapp.service.SettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicConfigController {

    private final SettingsService settingsService;

    @GetMapping("/config")
    public ResponseEntity<PublicAppConfigResponse> getPublicConfig() {
        return ResponseEntity.ok(settingsService.getPublicConfig());
    }
}