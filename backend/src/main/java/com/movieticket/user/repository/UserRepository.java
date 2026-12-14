package com.movieticket.user.repository;

import com.springframework.data.jpa.repository.JpaRepository;
import com.movieticket.user.entity.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
    
}
