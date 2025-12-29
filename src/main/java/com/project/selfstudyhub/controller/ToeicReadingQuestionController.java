package com.project.selfstudyhub.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ToeicReadingQuestionController {
    private static final Logger log = LoggerFactory.getLogger(ToeicReadingQuestionController.class);

    @GetMapping("/")
    public String index() {
        return "index.html";
    }

}
