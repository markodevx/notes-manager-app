package com.markodev.notesapp.repository;

import com.markodev.notesapp.model.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface NoteRepository extends JpaRepository<Note, Long> {

    Optional<Note> findByIdAndUserId(Long id, Long userId);

    @Query("""
            SELECT n
            FROM Note n
            WHERE n.user.id = :userId
              AND (
                    :search IS NULL
                    OR TRIM(:search) = ''
                    OR LOWER(n.title) LIKE LOWER(CONCAT('%', :search, '%'))
                    OR LOWER(n.description) LIKE LOWER(CONCAT('%', :search, '%'))
                  )
            """)
    List<Note> findAllByUserIdAndSearch(
            @Param("userId") Long userId,
            @Param("search") String search
    );

    @Query("""
            SELECT n
            FROM Note n
            JOIN n.user u
            WHERE :search IS NULL
               OR TRIM(:search) = ''
               OR LOWER(n.title) LIKE LOWER(CONCAT('%', :search, '%'))
               OR LOWER(n.description) LIKE LOWER(CONCAT('%', :search, '%'))
               OR LOWER(u.username) LIKE LOWER(CONCAT('%', :search, '%'))
            """)
    List<Note> findAllForAdminSearch(@Param("search") String search);
}