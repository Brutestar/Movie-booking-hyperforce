package com.movieticket.auth.service;

import com.movieticket.auth.dto.LoginRequestDTO;
import com.movieticket.security.JwtService;
import com.movieticket.user.entity.User;
import com.movieticket.user.entity.UserRole;
import com.movieticket.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AuthServiceTest {
    UserRepository users; PasswordEncoder encoder; JwtService jwt; AuthService service;
    @BeforeEach void setUp(){users=mock(UserRepository.class);encoder=mock(PasswordEncoder.class);jwt=mock(JwtService.class);service=new AuthService(users,encoder,jwt);}
    @Test void loginReturnsToken(){User u=new User();u.setId(4L);u.setEmail("a@b.com");u.setFullName("A User");u.setPasswordHash("hash");u.setRole(UserRole.CUSTOMER);when(users.findByEmailIgnoreCase("a@b.com")).thenReturn(Optional.of(u));when(encoder.matches("Password123", "hash")).thenReturn(true);when(jwt.generateToken(u)).thenReturn("signed-token");var result=service.login(new LoginRequestDTO("a@b.com","Password123"));assertEquals("signed-token",result.token());assertEquals(4L,result.userId());}
    @Test void loginRejectsWrongPassword(){User u=new User();u.setPasswordHash("hash");when(users.findByEmailIgnoreCase("a@b.com")).thenReturn(Optional.of(u));when(encoder.matches("wrong","hash")).thenReturn(false);assertThrows(BadCredentialsException.class,()->service.login(new LoginRequestDTO("a@b.com","wrong")));}
}
