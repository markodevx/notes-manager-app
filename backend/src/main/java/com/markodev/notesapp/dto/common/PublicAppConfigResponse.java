package com.markodev.notesapp.dto.common;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class PublicAppConfigResponse {
    private final String appName;
    private final String welcomeHeading;
    private final String welcomeSubheading;
    private final boolean registrationEnabled;
    private final int defaultNotesPageSize;
}