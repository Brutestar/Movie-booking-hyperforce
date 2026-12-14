
package com.movieticket.auth.dto;

import com.movieticket.user.entity.UserRole;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LoginResponseDTO {

    private String token;

    private String tokenType;

    private Long userId;

    private String fullName;

    private String email;

    private UserRole role;
}
