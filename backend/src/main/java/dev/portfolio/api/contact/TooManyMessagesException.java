package dev.portfolio.api.contact;

import java.time.Duration;

public class TooManyMessagesException extends RuntimeException {

    private final Duration retryAfter;

    public TooManyMessagesException(Duration retryAfter) {
        super("Too many messages from this connection. Try again in a few minutes.");
        this.retryAfter = retryAfter;
    }

    public Duration retryAfter() {
        return retryAfter;
    }
}
