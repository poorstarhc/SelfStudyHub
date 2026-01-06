package com.project.selfstudyhub.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/toeic/rc")
public class ToeicReadingQuestionController {
    private static final Logger log = LoggerFactory.getLogger(ToeicReadingQuestionController.class);

    @GetMapping("/main")
    public String index() {
        log.info("hello");
        return "/toeic/rc/rc_index";
    }

}
