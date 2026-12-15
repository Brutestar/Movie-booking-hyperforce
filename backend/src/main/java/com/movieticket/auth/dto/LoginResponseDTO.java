package com.movieticket.auth.dto;
import com.movieticket.user.entity.UserRole;
public record LoginResponseDTO(String token, String tokenType, Long userId, String fullName, String email, UserRole role) {}
