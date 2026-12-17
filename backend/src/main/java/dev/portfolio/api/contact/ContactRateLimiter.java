package dev.portfolio.api.contact;

import dev.portfolio.api.config.PortfolioProperties;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import org.springframework.stereotype.Component;

/** Allows a fixed number of messages per address and time window. Held in memory, so it suits one server. */
@Component
public class ContactRateLimiter {

    private record Window(Instant endsAt, int used) {}

    private final Map<String, Window> windows = new HashMap<>();
    private final PortfolioProperties.Contact limits;
    private final Clock clock;

    public ContactRateLimiter(PortfolioProperties properties, Clock clock) {
        this.limits = properties.contact();
        this.clock = clock;
    }

    public synchronized void check(String address) {
        Instant now = clock.instant();
        windows.values().removeIf(window -> !window.endsAt().isAfter(now));

        Window window = windows.getOrDefault(address, new Window(now.plus(limits.window()), 0));
        if (window.used() >= limits.maxMessages()) {
            throw new TooManyMessagesException(Duration.between(now, window.endsAt()));
        }
        windows.put(address, new Window(window.endsAt(), window.used() + 1));
    }
}
