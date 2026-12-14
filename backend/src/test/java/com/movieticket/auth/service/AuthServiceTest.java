
package com.movieticket.auth.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.time.LocalDateTime;
import java.util.Optional;

import com.movieticket.auth.dto.LoginRequestDTO;
import com.movieticket.auth.dto.LoginResponseDTO;
import com.movieticket.user.entity.User;
import com.movieticket.user.entity.UserRole;
import com.movieticket.user.repository.UserRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthService authService;

    private User user;

    @BeforeEach
    void setUp() {

        user = new User();

        user.setId(1L);
        user.setFullName("John");
        user.setEmail("john@gmail.com");
        user.setPasswordHash("$2a$12$exampleHash");
        user.setPhoneNumber("9876543210");
        user.setRole(UserRole.CUSTOMER);
        user.setCreatedAt(LocalDateTime.now());
    }

    private LoginRequestDTO createLoginRequest(
            String email, String password) {

        LoginRequestDTO request = new LoginRequestDTO();
        request.setEmail(email);
        request.setPassword(password);

        return request;
    }

    @Test
    void loginShouldSucceedWithValidCredentials() {

        LoginRequestDTO request =
                createLoginRequest("john@gmail.com", "password123");

        when(userRepository.findByEmailIgnoreCase("john@gmail.com"))
                .thenReturn(Optional.of(user));

        when(passwordEncoder.matches(
                "password123", user.getPasswordHash()))
                .thenReturn(true);

        when(jwtService.generateToken(user))
                .thenReturn("mock-jwt-token");

        LoginResponseDTO response = authService.login(request);

        assertNotNull(response);
        assertEquals("mock-jwt-token", response.getToken());
        assertEquals("Bearer", response.getTokenType());
        assertEquals(1L, response.getUserId());
        assertEquals("john@gmail.com", response.getEmail());
        assertEquals(UserRole.CUSTOMER, response.getRole());

        verify(userRepository).findByEmailIgnoreCase("john@gmail.com");
        verify(passwordEncoder).matches(
                "password123", user.getPasswordHash());
        verify(jwtService).generateToken(user);
    }

    @Test
    void loginShouldFailWhenEmailDoesNotExist() {

        LoginRequestDTO request =
                createLoginRequest("unknown@gmail.com", "password123");

        when(userRepository.findByEmailIgnoreCase("unknown@gmail.com"))
                .thenReturn(Optional.empty());

        assertThrows(
                BadCredentialsException.class,
                () -> authService.login(request)
        );

        verify(passwordEncoder, never()).matches(anyString(), anyString());
        verify(jwtService, never()).generateToken(any(User.class));
    }

    @Test
    void loginShouldFailWhenPasswordIsIncorrect() {

        LoginRequestDTO request =
                createLoginRequest("john@gmail.com", "wrongpassword");

        when(userRepository.findByEmailIgnoreCase("john@gmail.com"))
                .thenReturn(Optional.of(user));

        when(passwordEncoder.matches(
                "wrongpassword", user.getPasswordHash()))
                .thenReturn(false);

        assertThrows(
                BadCredentialsException.class,
                () -> authService.login(request)
        );

        verify(jwtService, never()).generateToken(any(User.class));
    }

    @Test
    void loginShouldGenerateJwtAfterSuccessfulPasswordVerification() {

        LoginRequestDTO request =
                createLoginRequest("john@gmail.com", "password123");

        when(userRepository.findByEmailIgnoreCase("john@gmail.com"))
                .thenReturn(Optional.of(user));

        when(passwordEncoder.matches(
                "password123", user.getPasswordHash()))
                .thenReturn(true);

        when(jwtService.generateToken(user))
                .thenReturn("generated-token");

        authService.login(request);

        verify(jwtService, times(1)).generateToken(user);
    }

    @Test
    void getCurrentUserShouldReturnUserDetails() {

        when(userRepository.findByEmailIgnoreCase("john@gmail.com"))
                .thenReturn(Optional.of(user));

        var response = authService.getCurrentUser("john@gmail.com");

        assertNotNull(response);
        assertEquals(1L, response.getId());
        assertEquals("John", response.getFullName());
        assertEquals("john@gmail.com", response.getEmail());
        assertEquals("9876543210", response.getPhoneNumber());
        assertEquals(UserRole.CUSTOMER, response.getRole());
    }

    @Test
    void getCurrentUserShouldFailWhenUserDoesNotExist() {

        when(userRepository.findByEmailIgnoreCase("unknown@gmail.com"))
                .thenReturn(Optional.empty());

        assertThrows(
                BadCredentialsException.class,
                () -> authService.getCurrentUser("unknown@gmail.com")
        );
    }
}
