package dev.portfolio.api.content;

public class ProjectNotFoundException extends RuntimeException {

    public ProjectNotFoundException(String slug) {
        super("No project is named '" + slug + "'.");
    }
}
