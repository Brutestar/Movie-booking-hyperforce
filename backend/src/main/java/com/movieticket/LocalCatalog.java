package com.movieticket;

import com.movieticket.movie.entity.Movie;
import com.movieticket.movie.repository.MovieRepository;
import com.movieticket.theatre.entity.*;
import com.movieticket.theatre.repository.*;
import com.movieticket.show.service.ShowService;
import com.movieticket.show.dto.ShowRequest;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;
import java.time.LocalDate;

@Component
@Profile("local")
record LocalCatalog(MovieRepository movies, TheatreRepository theatres,
                    ScreenRepository screens, ShowService shows) implements CommandLineRunner {
    public void run(String... args) {
        if (movies.count() > 0) return;
        add("Rajasab 2", "Horror Comedy", "Telugu", 148, "A visit to an old palace takes an unexpected turn when its unwelcome guests decide to stay. An evening of ghosts, family secrets and laughs.");
        add("Dooms Day", "Action", "English", 132, "As an eclipse plunges the city into chaos, a small crew races against the clock to find a way out.");
        add("Varanasi", "Adventure", "Telugu", 155, "An unexpected discovery along the ghats sends a young traveller on a journey through a city full of stories.");

        for (String name : new String[]{"HyperForce Arena, Kukatpally", "Skyline Cinemas, Gachibowli"}) {
            Theatre theatre = new Theatre();
            theatre.setName(name);
            theatre.setCity("Hyderabad");
            theatres.save(theatre);
            for (Movie movie : movies.findAll()) {
                Screen screen = new Screen();
                screen.setTheatre(theatre);
                screen.setName("Screen " + movie.getId());
                screen.setRows(6);
                screen.setSeatsPerRow(10);
                screen.setBasePrice(name.startsWith("Skyline") ? 200 : 180);
                screens.save(screen);
                for (int day = 0; day < 5; day++) {
                    for (int hour : new int[]{13, 19}) {
                        var start = LocalDate.now().plusDays(day).atTime(hour, 30);
                        shows.create(new ShowRequest(movie.getId(), screen.getId(), start,
                                start.plusMinutes(movie.getDurationMinutes())));
                    }
                }
            }
        }
    }

    private void add(String title, String genre, String language, int minutes, String description) {
        Movie movie = new Movie();
        movie.setTitle(title);
        movie.setGenre(genre);
        movie.setLanguage(language);
        movie.setDurationMinutes(minutes);
        movie.setDescription(description);
        movies.save(movie);
    }
}
