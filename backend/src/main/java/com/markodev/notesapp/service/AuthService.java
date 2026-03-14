package com.markodev.notesapp.service;

import com.markodev.notesapp.dto.auth.AuthResponse;
import com.markodev.notesapp.dto.auth.LoginRequest;
import com.markodev.notesapp.dto.auth.RegisterRequest;
import com.markodev.notesapp.exception.BadRequestException;
import com.markodev.notesapp.exception.UnauthorizedException;
import com.markodev.notesapp.model.ActivityLog;
import com.markodev.notesapp.model.User;
import com.markodev.notesapp.repository.ActivityLogRepository;
import com.markodev.notesapp.repository.UserRepository;
import com.markodev.notesapp.security.CustomUserPrincipal;
import com.markodev.notesapp.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.markodev.notesapp.model.Role;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final ActivityLogRepository activityLogRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final SettingsService settingsService;

    public AuthResult register(RegisterRequest request) {
        if (!settingsService.isRegistrationEnabled()) {
            throw new BadRequestException("Registration is currently disabled");
        }

        String username = request.getUsername().trim();

        if (userRepository.existsByUsername(username)) {
            throw new BadRequestException("Username is already taken");
        }

        User user = User.builder()
                .username(username)
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .build();

        User savedUser = userRepository.save(user);

        activityLogRepository.save(ActivityLog.builder()
                .user(savedUser)
                .note(null)
                .action("USER_REGISTERED")
                .details("User registered successfully")
                .build());

        CustomUserPrincipal principal = new CustomUserPrincipal(savedUser);
        String token = jwtService.generateToken(principal);

        return new AuthResult(
                token,
                AuthResponse.builder()
                        .userId(savedUser.getId())
                        .username(savedUser.getUsername())
                        .message("Registration successful")
                        .build()
        );
    }

    public AuthResult login(LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsername().trim(),
                            request.getPassword()
                    )
            );
        } catch (Exception ex) {
            throw new UnauthorizedException("Invalid username or password");
        }

        User user = userRepository.findByUsername(request.getUsername().trim())
                .orElseThrow(() -> new UnauthorizedException("Invalid username or password"));

        activityLogRepository.save(ActivityLog.builder()
                .user(user)
                .note(null)
                .action("USER_LOGGED_IN")
                .details("User logged in successfully")
                .build());

        CustomUserPrincipal principal = new CustomUserPrincipal(user);
        String token = jwtService.generateToken(principal);

        return new AuthResult(
                token,
                AuthResponse.builder()
                        .userId(user.getId())
                        .username(user.getUsername())
                        .message("Login successful")
                        .build()
        );
    }

    public record AuthResult(String token, AuthResponse response) {
    }
}