package dev.portfolio.api.contact;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Limits match the form in frontend/src/features/contact/schema.ts.
 *
 * @param website hidden from people; only bots fill it in
 */
public record ContactRequest(
        @NotNull(message = "Enter your name.")
                @Size(min = 2, max = 80, message = "Use between 2 and 80 characters.")
                String name,
        @NotBlank(message = "Enter your email address.")
                @Email(message = "Enter an email address like name@example.com.")
                @Size(max = 254, message = "Use 254 characters or fewer.")
                String email,
        @NotNull(message = "Write a message.")
                @Size(min = 20, max = 2000, message = "Use between 20 and 2,000 characters.")
                String message,
        String website) {

    public ContactRequest {
        name = strip(name);
        email = strip(email);
        message = strip(message);
    }

    boolean looksAutomated() {
        return website != null && !website.isBlank();
    }

    private static String strip(String value) {
        return value == null ? null : value.strip();
    }
}
