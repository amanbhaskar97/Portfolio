package dev.portfolio.api.content;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ContentController {

    private final ContentService content;

    public ContentController(ContentService content) {
        this.content = content;
    }

    @GetMapping("/profile")
    public Portfolio.Profile profile() {
        return content.portfolio().profile();
    }

    @GetMapping("/projects")
    public List<Portfolio.Project> projects() {
        return content.portfolio().projects();
    }

    @GetMapping("/projects/{slug}")
    public Portfolio.Project project(@PathVariable("slug") String slug) {
        return content.project(slug);
    }

    @GetMapping("/experience")
    public List<Portfolio.Experience> experience() {
        return content.portfolio().experience();
    }

    @GetMapping("/skills")
    public List<Portfolio.SkillGroup> skills() {
        return content.portfolio().skills();
    }
}
