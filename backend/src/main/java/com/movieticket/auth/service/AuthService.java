
package com.movieticket.auth.service;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.movieticket.auth.dto.LoginRequestDTO;
import com.movieticket.auth.dto.LoginResponseDTO;
import com.movieticket.user.dto.UserResponseDTO;
import com.movieticket.user.entity.User;
import com.movieticket.user.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public LoginResponseDTO login(LoginRequestDTO request) {

        // Find user using email
        User user = userRepository
                .findByEmailIgnoreCase(request.getEmail().trim())
                .orElseThrow(() ->
                        new BadCredentialsException("Invalid email or password"));

        // Verify submitted password against BCrypt hash
        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPasswordHash())) {

            throw new BadCredentialsException(
                    "Invalid email or password");
        }

        // Generate JWT token
        String token = jwtService.generateToken(user);

        // Return authentication response
        return new LoginResponseDTO(
                token,
                "Bearer",
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole()
        );
    }


public UserResponseDTO getCurrentUser(String email) {

    User user = userRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() ->
                    new BadCredentialsException("User not found"));

    return new UserResponseDTO(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getPhoneNumber(),
            user.getRole(),
            user.getCreatedAt()
    );
}

}
