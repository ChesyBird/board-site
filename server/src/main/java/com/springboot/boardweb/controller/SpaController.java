package com.springboot.boardweb.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {

    // React 화면 주소 → index.html (나머지는 React Router가 처리)
    @GetMapping({"/", "/posts", "/posts/new", "/posts/{id:\\d+}", "/posts/{id:\\d+}/edit",
            "/login", "/signup", "/admin"})
    public String forward() {
        return "forward:/index.html";
    }
}