package com.markodev.notesapp.dto.admin;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateSettingRequest {

    @NotBlank(message = "Setting value is required")
    @Size(max = 255, message = "Setting value must not exceed 255 characters")
    private String settingValue;
}