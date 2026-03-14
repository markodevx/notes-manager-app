package com.markodev.notesapp.service;

import com.markodev.notesapp.dto.note.NoteCreateRequest;
import com.markodev.notesapp.model.Role;
import com.markodev.notesapp.model.User;
import com.markodev.notesapp.repository.NoteRepository;
import com.markodev.notesapp.repository.UserRepository;
import com.markodev.notesapp.security.CustomUserPrincipal;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class NoteServiceTest {

    @Autowired
    private NoteService noteService;

    @Autowired
    private NoteRepository noteRepository;

    @Autowired
    private UserRepository userRepository;

    private User testUser;

    @BeforeEach
    void setUp() {
        String uniqueUsername = "noteservice_test_user_" + System.currentTimeMillis();

        testUser = User.builder()
                .username(uniqueUsername)
                .passwordHash("dummy-password-hash")
                .role(Role.USER)
                .build();

        testUser = userRepository.save(testUser);

        CustomUserPrincipal principal = new CustomUserPrincipal(testUser);

        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                        principal,
                        null,
                        principal.getAuthorities()
                );

        SecurityContextHolder.getContext().setAuthentication(authentication);
    }

    @AfterEach
    void tearDown() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void createNote_shouldPersistNote() {
        NoteCreateRequest request = new NoteCreateRequest();
        request.setTitle("Test Note");
        request.setDescription("This is a test note");
        request.setColor("default");

        var response = noteService.create(request);

        assertThat(response.getId()).isNotNull();
        assertThat(response.getTitle()).isEqualTo("Test Note");
        assertThat(response.getDescription()).isEqualTo("This is a test note");
        assertThat(noteRepository.findById(response.getId())).isPresent();
    }
}