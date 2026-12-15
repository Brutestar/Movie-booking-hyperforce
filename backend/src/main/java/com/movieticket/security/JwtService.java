package com.movieticket.security;
import com.movieticket.user.entity.User;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.util.Date;
import java.util.Base64;
@Service
public class JwtService {
 @Value("${jwt.secret}") private String secret;
 @Value("${jwt.expiration-ms:86400000}") private long expiration;
 private SecretKey key(){return Keys.hmacShaKeyFor(Base64.getDecoder().decode(secret));}
 public String generateToken(User u){Date now=new Date();return Jwts.builder().subject(u.getEmail()).claim("role",u.getRole().name()).issuedAt(now).expiration(new Date(now.getTime()+expiration)).signWith(key()).compact();}
 public String extractEmail(String token){return Jwts.parser().verifyWith(key()).build().parseSignedClaims(token).getPayload().getSubject();}
 public boolean isValid(String token,String email){try{return email.equals(extractEmail(token));}catch(JwtException|IllegalArgumentException e){return false;}}
}
