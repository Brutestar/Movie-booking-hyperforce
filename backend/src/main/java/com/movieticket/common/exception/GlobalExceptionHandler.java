package com.movieticket.common.exception;
import org.springframework.http.*;import org.springframework.web.bind.MethodArgumentNotValidException;import org.springframework.web.bind.annotation.*;import java.util.*;import org.springframework.security.authentication.BadCredentialsException;import org.springframework.security.access.AccessDeniedException;
@RestControllerAdvice public class GlobalExceptionHandler {
 @ExceptionHandler(UserAlreadyExistsException.class) public ResponseEntity<?> duplicate(RuntimeException e){return ResponseEntity.status(409).body(Map.of("error",e.getMessage()));}
 @ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<?> validation(MethodArgumentNotValidException e){Map<String,String> m=new LinkedHashMap<>();e.getBindingResult().getFieldErrors().forEach(x->m.put(x.getField(),x.getDefaultMessage()));return ResponseEntity.badRequest().body(Map.of("errors",m));}
 @ExceptionHandler(NoSuchElementException.class) public ResponseEntity<?> missing(Exception e){return ResponseEntity.status(404).body(Map.of("error",e.getMessage()));}
 @ExceptionHandler({IllegalArgumentException.class,IllegalStateException.class}) public ResponseEntity<?> bad(RuntimeException e){return ResponseEntity.badRequest().body(Map.of("error",e.getMessage()));}
 @ExceptionHandler(BadCredentialsException.class) public ResponseEntity<?> unauthorized(Exception e){return ResponseEntity.status(401).body(Map.of("error","Invalid credentials"));}
 @ExceptionHandler(AccessDeniedException.class) public ResponseEntity<?> forbidden(Exception e){return ResponseEntity.status(403).body(Map.of("error","Access denied"));}
 @ExceptionHandler(Exception.class) public ResponseEntity<?> general(Exception e){return ResponseEntity.status(500).body(Map.of("error","Internal server error"));}
}
