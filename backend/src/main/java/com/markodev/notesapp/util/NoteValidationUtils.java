package com.markodev.notesapp.util;

import com.markodev.notesapp.exception.BadRequestException;

import java.time.LocalDate;
import java.util.Set;

public final class NoteValidationUtils {

    private static final Set<String> ALLOWED_COLORS = Set.of(
            "default",
            "violet",
            "blue",
            "cyan",
            "green",
            "yellow",
            "orange",
            "red"
    );

    private NoteValidationUtils() {
    }

    public static void validateTitle(String title) {
        if (title == null || title.trim().isEmpty()) {
            throw new BadRequestException("Title must not be blank");
        }
    }

    public static void validateDescription(String description) {
        if (description == null || description.trim().isEmpty()) {
            throw new BadRequestException("Description must not be blank");
        }
    }

    public static void validateColor(String color) {
        if (color == null || color.trim().isEmpty()) {
            throw new BadRequestException("Color must not be blank");
        }

        if (!ALLOWED_COLORS.contains(color.trim().toLowerCase())) {
            throw new BadRequestException("Invalid note color selected");
        }
    }

    public static void validateDates(LocalDate dateFrom, LocalDate dateTo) {
        boolean bothNull = dateFrom == null && dateTo == null;
        boolean bothPresent = dateFrom != null && dateTo != null;

        if (!bothNull && !bothPresent) {
            throw new BadRequestException("Both dateFrom and dateTo must be provided together, or both must be empty");
        }

        if (bothPresent && dateTo.isBefore(dateFrom)) {
            throw new BadRequestException("dateTo cannot be before dateFrom");
        }
    }
}