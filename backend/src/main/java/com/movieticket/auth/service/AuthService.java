package com.movieticket.auth.service;
import com.movieticket.auth.dto.*; import com.movieticket.security.JwtService; import com.movieticket.user.repository.UserRepository;
import org.springframework.security.authentication.BadCredentialsException; import org.springframework.security.crypto.password.PasswordEncoder; import org.springframework.stereotype.Service;
@Service public class AuthService {
 private final UserRepository users; private final PasswordEncoder encoder; private final JwtService jwt;
 public AuthService(UserRepository u,PasswordEncoder e,JwtService j){users=u;encoder=e;jwt=j;}
 public LoginResponseDTO login(LoginRequestDTO r){var u=users.findByEmailIgnoreCase(r.email().trim()).orElseThrow(()->new BadCredentialsException("Invalid email or password"));if(!encoder.matches(r.password(),u.getPasswordHash()))throw new BadCredentialsException("Invalid email or password");return new LoginResponseDTO(jwt.generateToken(u),"Bearer",u.getId(),u.getFullName(),u.getEmail(),u.getRole());}
}
