package com.aiassistant.sdlc.controller;

import com.aiassistant.sdlc.model.Task;
import com.aiassistant.sdlc.service.TaskService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService service;

    public TaskController(TaskService service) {
        this.service = service;
    }

    @GetMapping
    public List<Task> all() {
        return service.getAll();
    }

    @PostMapping
    public Task add(@RequestBody Map<String, String> body) {
        return service.add(body.get("title"));
    }

    @PutMapping("/{id}/complete")
    public Task complete(@PathVariable int id) {
        return service.complete(id);
    }
}
