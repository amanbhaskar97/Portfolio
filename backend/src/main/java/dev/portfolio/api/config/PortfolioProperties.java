package dev.portfolio.api.config;

import java.time.Duration;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("portfolio")
public record PortfolioProperties(List<String> allowedOrigins, Contact contact) {

    public record Contact(int maxMessages, Duration window) {}
}
