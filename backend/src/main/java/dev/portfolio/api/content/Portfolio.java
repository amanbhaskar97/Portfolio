package dev.portfolio.api.content;

import java.util.List;

/** The shape of content/portfolio.json. */
public record Portfolio(
        Profile profile, List<Project> projects, List<Experience> experience, List<SkillGroup> skills) {

    public record Profile(
            boolean sample,
            String name,
            String role,
            String headline,
            String location,
            String availability,
            String email,
            List<String> bio,
            List<Principle> principles,
            List<Link> links) {}

    public record Principle(String title, String body) {}

    public record Link(String label, String url) {}

    public record Project(
            String slug,
            String title,
            String tagline,
            String year,
            String role,
            String summary,
            String problem,
            List<String> approach,
            String outcome,
            List<String> stack,
            String logo,
            String repoUrl,
            String liveUrl,
            Snippet snippet) {}

    public record Snippet(String filename, String language, String code) {}

    public record Experience(
            String company, String role, String start, String end, String summary, List<String> highlights) {}

    public record SkillGroup(String group, List<Skill> items) {}

    public record Skill(String name, String logo, String note) {}
}
