package dev.portfolio.api.content;

import java.io.IOException;
import java.io.InputStream;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import tools.jackson.databind.json.JsonMapper;

/** Reads the content once at startup, so a broken file stops the app instead of a visitor's request. */
@Service
public class ContentService {

    private final Portfolio portfolio;

    public ContentService(JsonMapper mapper, @Value("classpath:content/portfolio.json") Resource file)
            throws IOException {
        try (InputStream in = file.getInputStream()) {
            this.portfolio = mapper.readValue(in, Portfolio.class);
        }
    }

    public Portfolio portfolio() {
        return portfolio;
    }

    public Portfolio.Project project(String slug) {
        return portfolio.projects().stream()
                .filter(project -> project.slug().equals(slug))
                .findFirst()
                .orElseThrow(() -> new ProjectNotFoundException(slug));
    }
}
