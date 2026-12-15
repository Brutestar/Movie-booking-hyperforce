package com.movieticket.booking.controller;

import com.movieticket.booking.dto.BookingRequest;
import com.movieticket.booking.entity.Booking;
import com.movieticket.booking.service.BookingService;
import com.movieticket.common.enums.BookingStatus;
import com.movieticket.show.entity.MovieShow;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@Transactional
public class BookingController {
    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    record Seat(long id, String seatLabel) {}
    record ReservedSeat(Seat showSeat) {}
    record Response(long id, MovieShow show, BookingStatus status, double totalAmount,
                    List<ReservedSeat> seats) {
        static Response from(Booking booking) {
            var seats = booking.getSeats().stream().map(item -> {
                var seat = item.getShowSeat();
                return new ReservedSeat(new Seat(seat.getId(), seat.getSeatLabel()));
            }).toList();
            return new Response(booking.getId(), booking.getShow(), booking.getStatus(),
                    booking.getTotalAmount(), seats);
        }
    }

    @PostMapping
    public Response create(Authentication auth, @Valid @RequestBody BookingRequest request) {
        return Response.from(service.create(auth.getName(), request));
    }

    @GetMapping("/my")
    @Transactional(readOnly = true)
    public List<Response> mine(Authentication auth) {
        return service.mine(auth.getName()).stream().map(Response::from).toList();
    }

    @PostMapping("/{id}/cancel")
    public Response cancel(Authentication auth, @PathVariable Long id) {
        return Response.from(service.cancel(id, auth.getName()));
    }
}
