package com.project.selfstudyhub.controller.api;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/toeic/rc")
public class ToeicReadingQuestionApiController {

    private static final Logger log = LoggerFactory.getLogger(ToeicReadingQuestionApiController.class);
    private final String GEMINI_API_KEY;
    private final Client GEMINI_CLIENT;

    public ToeicReadingQuestionApiController(@Value("${spring.ai.gemini.api-key}") String GEMINI_API_KEY) {
        this.GEMINI_API_KEY = GEMINI_API_KEY;

        GEMINI_CLIENT = Client.builder()
                .apiKey(this.GEMINI_API_KEY)
                .build();
    }

    @GetMapping("/generate-question/{part}/{level}")
    public String generateRCQuestion(@PathVariable String part, @PathVariable String level) {
        // todo 프롬프트 클래스로 이동
        String systemPrompt = String.format(
                "규칙: 토익문제를 내야함. 문제는 토익처럼 영어로. 해설은 한국어로. " +
                        "토익문제는 빈출문제 및 실제 시험에 도움될만한 문제로 제출." +
                        "문제는 1문제씩만 제출한다." +
                        "문제에 part와 level을 명시.(어떤 문제인지)" +
                        "토익 시험에 활용할 것이기 때문에 문제와 정답 확실하게 출제 해야함." +
                        "문제 해설은 공부를 위해 확실하고 분명하게, 그리고 친절하게 설명해줘. 해설엔 문제와 정답의 한국어 해설도 필요해." +
                        "인사나 너무 과도한 설명은 제외하고 깔끔하게 설명부탁" +
                        "Output: JSON 형식.\n" +
                        "Target: %s, Level: %s. Rule: No chit-chat, no markdown blocks.\n" +
                        "Schema: {q: 'question', o: ['A','B','C','D'], a: 'index', e: 'explanation'}",
                part, level
        );

        GenerateContentResponse response =
                GEMINI_CLIENT.models.generateContent(
                        "gemini-2.5-flash",
                        systemPrompt,
                        null);

        log.info("response : {}" ,response);
        log.info("response text : {}" ,response.text());

        return response.text();
    }

}
