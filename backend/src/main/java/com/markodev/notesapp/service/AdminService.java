package com.markodev.notesapp.service;

import com.markodev.notesapp.dto.admin.*;
import com.markodev.notesapp.dto.note.NoteResponse;
import com.markodev.notesapp.dto.note.NoteUpdateRequest;
import com.markodev.notesapp.exception.ResourceNotFoundException;
import com.markodev.notesapp.mapper.NoteMapper;
import com.markodev.notesapp.model.ActivityLog;
import com.markodev.notesapp.model.Note;
import com.markodev.notesapp.repository.ActivityLogRepository;
import com.markodev.notesapp.repository.NoteRepository;
import com.markodev.notesapp.util.NoteValidationUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import java.util.Comparator;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class AdminService {

    private final NoteRepository noteRepository;
    private final ActivityLogRepository activityLogRepository;
    private final NoteMapper noteMapper;

    @Transactional(readOnly = true)
    public AdminNotesPageResponse getAllNotes(int page, int size, String sortBy, String search) {
        int safePage = Math.max(page, 0);
        int safeSize = normalizePageSize(size);

        List<Note> filteredNotes = noteRepository.findAllForAdminSearch(search);
        List<Note> sortedNotes = filteredNotes.stream()
                .sorted(buildComparator(sortBy))
                .toList();

        int fromIndex = Math.min(safePage * safeSize, sortedNotes.size());
        int toIndex = Math.min(fromIndex + safeSize, sortedNotes.size());

        List<AdminNoteRowResponse> pageContent = sortedNotes.subList(fromIndex, toIndex)
                .stream()
                .map(this::toAdminNoteRow)
                .toList();

        int totalPages = sortedNotes.isEmpty() ? 0 : (int) Math.ceil((double) sortedNotes.size() / safeSize);

        return AdminNotesPageResponse.builder()
                .content(pageContent)
                .page(safePage)
                .size(safeSize)
                .totalElements(sortedNotes.size())
                .totalPages(totalPages)
                .first(safePage == 0)
                .last(totalPages == 0 || safePage >= totalPages - 1)
                .build();
    }

    private Comparator<Note> buildComparator(String sortBy) {
    if (sortBy == null || sortBy.isBlank() || sortBy.equalsIgnoreCase("updated")) {
        return Comparator.comparing(
                Note::getUpdatedAt,
                Comparator.nullsLast(Comparator.reverseOrder())
        );
    }

        return switch (sortBy.toLowerCase()) {
            case "created" -> Comparator.comparing(
                    Note::getCreatedAt,
                    Comparator.nullsLast(Comparator.reverseOrder())
            );
            case "priority" -> Comparator
                    .comparingInt((Note note) -> priorityRank(note.getPriority()))
                    .thenComparing(Note::getUpdatedAt, Comparator.nullsLast(Comparator.reverseOrder()));
            case "size" -> Comparator
                    .comparingInt(this::noteSize)
                    .reversed()
                    .thenComparing(Note::getUpdatedAt, Comparator.nullsLast(Comparator.reverseOrder()));
            default -> Comparator.comparing(
                    Note::getUpdatedAt,
                    Comparator.nullsLast(Comparator.reverseOrder())
            );
        };
    }

    private int priorityRank(com.markodev.notesapp.model.Priority priority) {
        if (priority == null) {
            return 3;
        }

        return switch (priority) {
            case HIGH -> 0;
            case MEDIUM -> 1;
            case LOW -> 2;
        };
    }

    private int noteSize(Note note) {
        int titleLength = note.getTitle() != null ? note.getTitle().length() : 0;
        int descriptionLength = note.getDescription() != null ? note.getDescription().length() : 0;
        return titleLength + descriptionLength;
    }

    @Transactional(readOnly = true)
    public NoteResponse getNoteById(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found"));

        return noteMapper.toResponse(note);
    }

    public NoteResponse updateNote(Long id, NoteUpdateRequest request) {
        NoteValidationUtils.validateTitle(request.getTitle());
        NoteValidationUtils.validateDescription(request.getDescription());
        NoteValidationUtils.validateColor(request.getColor());
        NoteValidationUtils.validateDates(request.getDateFrom(), request.getDateTo());

        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found"));

        note.setTitle(request.getTitle().trim());
        note.setDescription(request.getDescription().trim());
        note.setColor(request.getColor().trim());
        note.setPriority(request.getPriority());
        note.setDateFrom(request.getDateFrom());
        note.setDateTo(request.getDateTo());

        Note updated = noteRepository.save(note);

        activityLogRepository.save(ActivityLog.builder()
                .user(note.getUser())
                .note(updated)
                .action("ADMIN_NOTE_UPDATED")
                .details("Admin updated note id=" + updated.getId())
                .build());

        return noteMapper.toResponse(updated);
    }

    public void deleteNote(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found"));

        activityLogRepository.save(ActivityLog.builder()
                .user(note.getUser())
                .note(note)
                .action("ADMIN_NOTE_DELETED")
                .details("Admin deleted note id=" + note.getId())
                .build());

        noteRepository.delete(note);
    }

    @Transactional(readOnly = true)
    public ActivityLogsPageResponse getLogs(int page, int size) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Pageable pageable = PageRequest.of(safePage, safeSize);
        Page<ActivityLog> logsPage = activityLogRepository.findAllByOrderByCreatedAtDesc(pageable);

        return ActivityLogsPageResponse.builder()
                .content(logsPage.getContent().stream().map(this::toLogResponse).toList())
                .page(logsPage.getNumber())
                .size(logsPage.getSize())
                .totalElements(logsPage.getTotalElements())
                .totalPages(logsPage.getTotalPages())
                .first(logsPage.isFirst())
                .last(logsPage.isLast())
                .build();
    }

    private AdminNoteRowResponse toAdminNoteRow(Note note) {
        return AdminNoteRowResponse.builder()
                .id(note.getId())
                .userId(note.getUser().getId())
                .username(note.getUser().getUsername())
                .title(note.getTitle())
                .color(note.getColor())
                .priority(note.getPriority())
                .dateFrom(note.getDateFrom())
                .dateTo(note.getDateTo())
                .createdAt(note.getCreatedAt())
                .updatedAt(note.getUpdatedAt())
                .build();
    }

    private ActivityLogResponse toLogResponse(ActivityLog log) {
        return ActivityLogResponse.builder()
                .id(log.getId())
                .userId(log.getUser().getId())
                .username(log.getUser().getUsername())
                .noteId(log.getNote() != null ? log.getNote().getId() : null)
                .action(log.getAction())
                .details(log.getDetails())
                .createdAt(log.getCreatedAt())
                .build();
    }

    private int normalizePageSize(int size) {
        if (size <= 0) {
            return 10;
        }
        return Math.min(size, 100);
    }
}