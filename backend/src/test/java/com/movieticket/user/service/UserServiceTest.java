
package com.movieticket.user.service;

import com.movieticket.common.exception.UserAlreadyExistsException;
import com.movieticket.user.dto.UserRequestDTO;
import com.movieticket.user.dto.UserResponseDTO;
import com.movieticket.user.entity.User;
import com.movieticket.user.entity.UserRole;
import com.movieticket.user.repository.UserRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    @BeforeEach
    void setUp() {
        passwordEncoder = new BCryptPasswordEncoder();
        userService = new UserService(userRepository, passwordEncoder);
    }

    private UserRequestDTO createRequest() {
        UserRequestDTO request = new UserRequestDTO();

        request.setFullName("Sai Sarath");
        request.setEmail("sarath@gmail.com");
        request.setPassword("Sarath@123");
        request.setPhoneNumber("9876543210");

        return request;
    }

    @Test
    void registerUser_ShouldSaveUserSuccessfully() {

        UserRequestDTO request = createRequest();

        when(userRepository.existsByEmailIgnoreCase(
                "sarath@gmail.com")).thenReturn(false);

        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> {
                    User user = invocation.getArgument(0);
                    user.setId(1L);
                    return user;
                });

        UserResponseDTO response = userService.registerUser(request);

        assertNotNull(response);
        assertEquals(1L, response.getId());
        assertEquals("Sai Sarath", response.getFullName());
        assertEquals("sarath@gmail.com", response.getEmail());
        assertEquals(UserRole.CUSTOMER, response.getRole());

        verify(userRepository, times(1))
                .save(any(User.class));
    }

    @Test
    void registerUser_ShouldThrowException_WhenEmailAlreadyExists() {

        UserRequestDTO request = createRequest();

        when(userRepository.existsByEmailIgnoreCase(
                "sarath@gmail.com")).thenReturn(true);

        assertThrows(
                UserAlreadyExistsException.class,
                () -> userService.registerUser(request)
        );

        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void registerUser_ShouldStoreHashedPassword() {

        UserRequestDTO request = createRequest();

        when(userRepository.existsByEmailIgnoreCase(anyString()))
                .thenReturn(false);

        ArgumentCaptor<User> userCaptor =
                ArgumentCaptor.forClass(User.class);

        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        userService.registerUser(request);

        verify(userRepository).save(userCaptor.capture());

        User savedUser = userCaptor.getValue();

        assertNotEquals(
                request.getPassword(),
                savedUser.getPasswordHash()
        );

        assertTrue(
                passwordEncoder.matches(
                        request.getPassword(),
                        savedUser.getPasswordHash()
                )
        );
    }

    @Test
    void registerUser_ShouldNormalizeEmailToLowercase() {

        UserRequestDTO request = createRequest();
        request.setEmail("  SARATH@GMAIL.COM  ");

        when(userRepository.existsByEmailIgnoreCase(
                "sarath@gmail.com")).thenReturn(false);

        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        UserResponseDTO response = userService.registerUser(request);

        assertEquals("sarath@gmail.com", response.getEmail());
    }

    @Test
    void registerUser_ShouldAssignCustomerRoleByDefault() {

        UserRequestDTO request = createRequest();

        when(userRepository.existsByEmailIgnoreCase(anyString()))
                .thenReturn(false);

        ArgumentCaptor<User> userCaptor =
                ArgumentCaptor.forClass(User.class);

        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        userService.registerUser(request);

        verify(userRepository).save(userCaptor.capture());

        assertEquals(
                UserRole.CUSTOMER,
                userCaptor.getValue().getRole()
        );
    }
}
