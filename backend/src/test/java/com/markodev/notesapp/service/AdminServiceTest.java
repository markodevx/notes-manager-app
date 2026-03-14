package com.markodev.notesapp.service;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class AdminServiceTest {

    @Autowired
    private AdminService adminService;

    @Test
    void getLogs_shouldReturnPageObject() {

        var result = adminService.getLogs(0, 10);

        assertThat(result).isNotNull();
        assertThat(result.getSize()).isEqualTo(10);
    }
}