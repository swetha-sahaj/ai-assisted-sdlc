package com.aiassistant.sdlc.storage;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.type.TypeReference;
import com.aiassistant.sdlc.model.Task;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Component
public class TaskStore {
    private final File file = new File("tasks.json");
    private final ObjectMapper mapper = new ObjectMapper();

    public List<Task> load() {
        if (!file.exists()) return new ArrayList<>();
        try {
            return mapper.readValue(file, new TypeReference<List<Task>>() {});
        } catch (IOException e) {
            return new ArrayList<>();
        }
    }

    public void save(List<Task> tasks) {
        try {
            mapper.writerWithDefaultPrettyPrinter().writeValue(file, tasks);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
