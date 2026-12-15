package com.movieticket.movie.entity;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="movies") @Getter @Setter @NoArgsConstructor public class Movie {@Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;@Column(nullable=false) private String title;@Column(length=2000) private String description;private String genre;private Integer durationMinutes;private String language;private String certificate;private String posterUrl;private boolean active=true;}
