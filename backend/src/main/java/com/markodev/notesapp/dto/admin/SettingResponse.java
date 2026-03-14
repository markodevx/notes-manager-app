package com.markodev.notesapp.dto.admin;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class SettingResponse {
    private final Long id;
    private final String settingKey;
    private final String settingValue;
    private final String description;
}