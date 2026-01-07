package com.example.myfirstProject;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController

public class myClass {
    @GetMapping("xyz")
    public String sayHello(){
        return "Hello";
    }
}
