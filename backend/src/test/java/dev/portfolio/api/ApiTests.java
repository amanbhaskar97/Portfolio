package dev.portfolio.api;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import dev.portfolio.api.contact.ContactMessageRepository;
import dev.portfolio.api.content.ContentService;
import dev.portfolio.api.content.Portfolio;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:test")
@AutoConfigureMockMvc
class ApiTests {

    private static final String LONG_ENOUGH = "Hello, I would like to talk about a role.";

    @Autowired MockMvc mvc;
    @Autowired ContactMessageRepository messages;
    @Autowired ContentService content;

    @BeforeEach
    void clear() {
        messages.deleteAll();
    }

    @Test
    void servesContent() throws Exception {
        mvc.perform(get("/api/profile")).andExpect(status().isOk()).andExpect(jsonPath("$.name").isNotEmpty());
        mvc.perform(get("/api/projects")).andExpect(status().isOk()).andExpect(jsonPath("$[0].slug").isNotEmpty());
        mvc.perform(get("/api/experience")).andExpect(status().isOk()).andExpect(jsonPath("$[0].company").isNotEmpty());
        mvc.perform(get("/api/skills")).andExpect(status().isOk()).andExpect(jsonPath("$[0].items[0].name").isNotEmpty());
    }

    @Test
    void servesOneProjectAndExplainsUnknownOnes() throws Exception {
        // Uses whatever is in content/portfolio.json, so editing the content never breaks this test.
        Portfolio.Project first = content.portfolio().projects().getFirst();
        mvc.perform(get("/api/projects/" + first.slug()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value(first.title()));
        mvc.perform(get("/api/projects/nope"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.detail").value("No project is named 'nope'."));
    }

    @Test
    void storesTrimmedMessage() throws Exception {
        mvc.perform(contact("10.0.0.1", "  Sam Lee ", "sam@example.com", LONG_ENOUGH, ""))
                .andExpect(status().isCreated());

        assertThat(messages.findAll()).singleElement().satisfies(saved -> {
            assertThat(saved.getName()).isEqualTo("Sam Lee");
            assertThat(saved.getCreatedAt()).isNotNull();
        });
    }

    @Test
    void namesEachInvalidField() throws Exception {
        mvc.perform(contact("10.0.0.2", " ", "nonsense", "short", ""))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.name").isNotEmpty())
                .andExpect(jsonPath("$.errors.email").isNotEmpty())
                .andExpect(jsonPath("$.errors.message").isNotEmpty());
        assertThat(messages.count()).isZero();
    }

    @Test
    void ignoresBots() throws Exception {
        mvc.perform(contact("10.0.0.3", "Bot", "bot@example.com", LONG_ENOUGH, "http://spam.example"))
                .andExpect(status().isCreated());
        assertThat(messages.count()).isZero();
    }

    @Test
    void limitsMessagesPerAddress() throws Exception {
        for (int i = 0; i < 5; i++) {
            mvc.perform(contact("10.0.0.4", "Sam Lee", "sam@example.com", LONG_ENOUGH, ""))
                    .andExpect(status().isCreated());
        }
        mvc.perform(contact("10.0.0.4", "Sam Lee", "sam@example.com", LONG_ENOUGH, ""))
                .andExpect(status().isTooManyRequests())
                .andExpect(header().exists("Retry-After"));
        mvc.perform(contact("10.0.0.5", "Sam Lee", "sam@example.com", LONG_ENOUGH, ""))
                .andExpect(status().isCreated());
        assertThat(messages.count()).isEqualTo(6);
    }

    @Test
    void allowsOnlyConfiguredOrigins() throws Exception {
        mvc.perform(get("/api/profile").header("Origin", "http://localhost:5173"))
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5173"));
        mvc.perform(get("/api/profile").header("Origin", "http://evil.example")).andExpect(status().isForbidden());
    }

    private static MockHttpServletRequestBuilder contact(
            String address, String name, String email, String message, String website) {
        String body = """
                {"name": "%s", "email": "%s", "message": "%s", "website": "%s"}
                """.formatted(name, email, message, website);
        return post("/api/contact").contentType(MediaType.APPLICATION_JSON).content(body).with(request -> {
            request.setRemoteAddr(address);
            return request;
        });
    }
}
