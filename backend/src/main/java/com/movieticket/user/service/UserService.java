
package com.movieticket.user.service;

import com.movieticket.common.exception.UserAlreadyExistsException;
import com.movieticket.user.dto.UserRequestDTO;
import com.movieticket.user.dto.UserResponseDTO;
import com.movieticket.user.entity.User;
import com.movieticket.user.entity.UserRole;
import com.movieticket.user.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UserResponseDTO registerUser(UserRequestDTO request) {

        String normalizedEmail = request.getEmail()
                .trim()
                .toLowerCase();

        // Check whether email already exists
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new UserAlreadyExistsException(
                    "An account with this email already exists"
            );
        }

        // Create User entity
        User user = new User();

        user.setFullName(request.getFullName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(
                passwordEncoder.encode(request.getPassword())
        );
        user.setPhoneNumber(request.getPhoneNumber());
        user.setRole(UserRole.CUSTOMER);

        // Save user in database
        User savedUser = userRepository.save(user);

        // Convert Entity into Response DTO
        return new UserResponseDTO(
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getPhoneNumber(),
                savedUser.getRole(),
                savedUser.getCreatedAt()
        );
    }
}
