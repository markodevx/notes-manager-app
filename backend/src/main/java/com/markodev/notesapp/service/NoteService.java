package com.markodev.notesapp.service;

import com.markodev.notesapp.dto.note.NoteCreateRequest;
import com.markodev.notesapp.dto.note.NoteResponse;
import com.markodev.notesapp.dto.note.NoteUpdateRequest;
import com.markodev.notesapp.dto.note.NotesPageResponse;
import com.markodev.notesapp.exception.ResourceNotFoundException;
import com.markodev.notesapp.mapper.NoteMapper;
import com.markodev.notesapp.model.ActivityLog;
import com.markodev.notesapp.model.Note;
import com.markodev.notesapp.model.Priority;
import com.markodev.notesapp.model.User;
import com.markodev.notesapp.repository.ActivityLogRepository;
import com.markodev.notesapp.repository.NoteRepository;
import com.markodev.notesapp.repository.UserRepository;
import com.markodev.notesapp.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.markodev.notesapp.util.NoteValidationUtils;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;
    private final ActivityLogRepository activityLogRepository;
    private final NoteMapper noteMapper;

    public NoteResponse create(NoteCreateRequest request) {
        NoteValidationUtils.validateTitle(request.getTitle());
        NoteValidationUtils.validateDescription(request.getDescription());
        NoteValidationUtils.validateColor(request.getColor());
        NoteValidationUtils.validateDates(request.getDateFrom(), request.getDateTo());

        Long userId = SecurityUtils.getCurrentUserId();
        User user = getUserOrThrow(userId);

        Note note = Note.builder()
                .user(user)
                .title(request.getTitle().trim())
                .description(request.getDescription().trim())
                .color(request.getColor().trim())
                .priority(request.getPriority())
                .dateFrom(request.getDateFrom())
                .dateTo(request.getDateTo())
                .build();

        Note savedNote = noteRepository.save(note);

        log(user, savedNote, "NOTE_CREATED", "Note created successfully");

        return noteMapper.toResponse(savedNote);
    }

    public NotesPageResponse getAll(int page, int size, String sortBy, String search) {
        Long userId = SecurityUtils.getCurrentUserId();

        int safePage = Math.max(page, 0);
        int safeSize = normalizePageSize(size);

        List<Note> filteredNotes = noteRepository.findAllByUserIdAndSearch(userId, search);
        List<Note> sortedNotes = filteredNotes.stream()
                .sorted(buildComparator(sortBy))
                .toList();

        int fromIndex = Math.min(safePage * safeSize, sortedNotes.size());
        int toIndex = Math.min(fromIndex + safeSize, sortedNotes.size());

        List<NoteResponse> pageContent = sortedNotes.subList(fromIndex, toIndex)
                .stream()
                .map(noteMapper::toResponse)
                .toList();

        int totalPages = sortedNotes.isEmpty() ? 0 : (int) Math.ceil((double) sortedNotes.size() / safeSize);

        return NotesPageResponse.builder()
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
            case "date" -> Comparator
                    .comparing(Note::getDateFrom, Comparator.nullsLast(Comparator.naturalOrder()))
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

    private int priorityRank(Priority priority) {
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

    public NoteResponse getById(Long id) {
        Long userId = SecurityUtils.getCurrentUserId();
        Note note = getUserNoteOrThrow(id, userId);
        return noteMapper.toResponse(note);
    }

    public NoteResponse update(Long id, NoteUpdateRequest request) {
        NoteValidationUtils.validateTitle(request.getTitle());
        NoteValidationUtils.validateDescription(request.getDescription());
        NoteValidationUtils.validateColor(request.getColor());
        NoteValidationUtils.validateDates(request.getDateFrom(), request.getDateTo());

        Long userId = SecurityUtils.getCurrentUserId();
        Note note = getUserNoteOrThrow(id, userId);

        note.setTitle(request.getTitle().trim());
        note.setDescription(request.getDescription().trim());
        note.setColor(request.getColor().trim());
        note.setPriority(request.getPriority());
        note.setDateFrom(request.getDateFrom());
        note.setDateTo(request.getDateTo());

        Note updatedNote = noteRepository.save(note);

        log(note.getUser(), updatedNote, "NOTE_UPDATED", "Note updated successfully");

        return noteMapper.toResponse(updatedNote);
    }

    public void delete(Long id) {
        Long userId = SecurityUtils.getCurrentUserId();
        Note note = getUserNoteOrThrow(id, userId);

        log(note.getUser(), note, "NOTE_DELETED", "Note deleted successfully");
        noteRepository.delete(note);
    }

    private User getUserOrThrow(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private Note getUserNoteOrThrow(Long noteId, Long userId) {
        return noteRepository.findByIdAndUserId(noteId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found"));
    }

    private int normalizePageSize(int size) {
        if (size <= 0) {
            return 9;
        }
        if (size > 100) {
            return 100;
        }
        return size;
    }

    private void log(User user, Note note, String action, String details) {
        activityLogRepository.save(ActivityLog.builder()
                .user(user)
                .note(note)
                .action(action)
                .details(details)
                .build());
    }
}