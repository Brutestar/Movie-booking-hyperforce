
package com.movieticket.auth.service;

import static org.junit.jupiter.api.Assertions.*;

import java.util.Base64;
import java.util.concurrent.TimeUnit;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.User;
import org.springframework.test.util.ReflectionTestUtils;

import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;

class JwtServiceTest {

    private JwtService jwtService;

    private String testSecret;

    @BeforeEach
    void setUp() {

        jwtService = new JwtService();

        // Test-only 256-bit key. Never use this key in production.
        byte[] keyBytes = new byte[32];

        for (int i = 0; i < keyBytes.length; i++) {
            keyBytes[i] = (byte) (i + 1);
        }

        testSecret = Base64.getEncoder().encodeToString(keyBytes);

        ReflectionTestUtils.setField(
                jwtService, "secretKey", testSecret);

        ReflectionTestUtils.setField(
                jwtService, "jwtExpiration",
                TimeUnit.MINUTES.toMillis(5));
    }

    private UserDetails createUserDetails(String email) {

        return User.withUsername(email)
                .password("encoded-password")
                .roles("CUSTOMER")
                .build();
    }

    @Test
    void generateTokenShouldReturnNonEmptyJwt() {

        UserDetails user = createUserDetails("john@gmail.com");

        String token = jwtService.generateToken(
                createEntityUser("john@gmail.com"));

        assertNotNull(token);
        assertFalse(token.isBlank());
        assertEquals("john@gmail.com", jwtService.extractUsername(token));
    }

    @Test
    void extractUsernameShouldReturnEmailFromToken() {

        String email = "john@gmail.com";

        String token = jwtService.generateToken(
                createEntityUser(email));

        String extractedEmail = jwtService.extractUsername(token);

        assertEquals(email, extractedEmail);
    }

    @Test
    void tokenShouldBeValidForMatchingUser() {

        UserDetails user = createUserDetails("john@gmail.com");

        String token = jwtService.generateToken(
                createEntityUser("john@gmail.com"));

        assertTrue(jwtService.isTokenValid(token, user));
    }

    @Test
    void tokenShouldBeInvalidForDifferentUser() {

        UserDetails differentUser =
                createUserDetails("another@gmail.com");

        String token = jwtService.generateToken(
                createEntityUser("john@gmail.com"));

        assertFalse(jwtService.isTokenValid(token, differentUser));
    }

    @Test
    void expiredTokenShouldBeRejected() {

        ReflectionTestUtils.setField(
                jwtService, "jwtExpiration", -1000L);

        String token = jwtService.generateToken(
                createEntityUser("john@gmail.com"));

        assertThrows(
                ExpiredJwtException.class,
                () -> jwtService.extractUsername(token)
        );
    }

    @Test
    void tokenWithInvalidSignatureShouldBeRejected() {

        String token = jwtService.generateToken(
                createEntityUser("john@gmail.com"));

        JwtService anotherJwtService = new JwtService();

        byte[] differentKey = new byte[32];

        for (int i = 0; i < differentKey.length; i++) {
            differentKey[i] = (byte) (i + 50);
        }

        ReflectionTestUtils.setField(
                anotherJwtService,
                "secretKey",
                Base64.getEncoder().encodeToString(differentKey)
        );

        assertThrows(
                JwtException.class,
                () -> anotherJwtService.extractUsername(token)
        );
    }

    private com.movieticket.user.entity.User createEntityUser(String email) {

        com.movieticket.user.entity.User user =
                new com.movieticket.user.entity.User();

        user.setEmail(email);
        user.setRole(com.movieticket.user.entity.UserRole.CUSTOMER);

        return user;
    }
}
