package com.aiassistant.sdlc.service;

import com.aiassistant.sdlc.model.Task;
import com.aiassistant.sdlc.storage.TaskStore;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class TaskService {
    private final TaskStore store;
    private final AtomicInteger idGenerator = new AtomicInteger(1);

    public TaskService(TaskStore store) {
        this.store = store;
    }

    public List<Task> getAll() {
        return store.load();
    }

    public Task add(String title) {
        List<Task> tasks = store.load();
        Task task = new Task(idGenerator.getAndIncrement(), title, false);
        tasks.add(task);
        store.save(tasks);
        return task;
    }

    public Task complete(int id) {
        List<Task> tasks = store.load();
        for (Task t : tasks) {
            if (t.getId() == id) {
                t.setCompleted(true);
            }
        }
        store.save(tasks);
        return tasks.stream().filter(t -> t.getId() == id).findFirst().orElse(null);
    }
}
