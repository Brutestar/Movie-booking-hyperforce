package com.movieticket.booking.dto;import jakarta.validation.constraints.*;import java.util.List;public record BookingRequest(@NotNull Long showId,@NotEmpty List<@NotNull Long> seatIds){}
