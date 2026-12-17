package dev.portfolio.api.contact;

import java.time.Clock;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    private final ContactMessageRepository messages;
    private final ContactRateLimiter rateLimiter;
    private final Clock clock;

    public ContactService(ContactMessageRepository messages, ContactRateLimiter rateLimiter, Clock clock) {
        this.messages = messages;
        this.rateLimiter = rateLimiter;
        this.clock = clock;
    }

    public void receive(ContactRequest request, String address) {
        if (request.looksAutomated()) {
            return; // Answer as if it worked, so the bot has nothing to learn from.
        }
        rateLimiter.check(address);
        messages.save(new ContactMessage(request.name(), request.email(), request.message(), clock.instant()));
    }
}
