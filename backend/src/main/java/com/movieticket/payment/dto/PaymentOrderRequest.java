package com.movieticket.payment.dto;import jakarta.validation.constraints.NotNull;public record PaymentOrderRequest(@NotNull Long bookingId){}
