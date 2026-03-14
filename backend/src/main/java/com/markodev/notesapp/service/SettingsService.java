package com.markodev.notesapp.service;

import com.markodev.notesapp.dto.admin.SettingResponse;
import com.markodev.notesapp.dto.admin.UpdateSettingRequest;
import com.markodev.notesapp.dto.common.PublicAppConfigResponse;
import com.markodev.notesapp.exception.ResourceNotFoundException;
import com.markodev.notesapp.model.Setting;
import com.markodev.notesapp.repository.SettingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SettingsService {

    private final SettingRepository settingRepository;

    public PublicAppConfigResponse getPublicConfig() {
        return PublicAppConfigResponse.builder()
                .appName(getRequiredValue("app_name"))
                .welcomeHeading(getRequiredValue("welcome_heading"))
                .welcomeSubheading(getRequiredValue("welcome_subheading"))
                .registrationEnabled(Boolean.parseBoolean(getRequiredValue("registration_enabled")))
                .defaultNotesPageSize(parseIntSetting("default_notes_page_size", 9))
                .build();
    }

    public List<SettingResponse> getAllSettings() {
        return settingRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public SettingResponse updateSetting(Long id, UpdateSettingRequest request) {
        Setting setting = settingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Setting not found"));

        setting.setSettingValue(request.getSettingValue().trim());

        Setting updated = settingRepository.save(setting);
        return toResponse(updated);
    }

    public boolean isRegistrationEnabled() {
        return Boolean.parseBoolean(getRequiredValue("registration_enabled"));
    }

    private String getRequiredValue(String key) {
        return settingRepository.findBySettingKey(key)
                .map(Setting::getSettingValue)
                .orElseThrow(() -> new ResourceNotFoundException("Required setting not found: " + key));
    }

    private int parseIntSetting(String key, int fallback) {
        try {
            return Integer.parseInt(getRequiredValue(key));
        } catch (NumberFormatException ex) {
            return fallback;
        }
    }

    private SettingResponse toResponse(Setting setting) {
        return SettingResponse.builder()
                .id(setting.getId())
                .settingKey(setting.getSettingKey())
                .settingValue(setting.getSettingValue())
                .description(setting.getDescription())
                .build();
    }
}