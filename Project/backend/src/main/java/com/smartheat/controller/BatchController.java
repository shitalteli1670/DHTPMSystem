package com.smartheat.controller;

import com.smartheat.dto.BatchDTO;
import com.smartheat.service.BatchService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/batch")
@CrossOrigin
public class BatchController {

    private final BatchService service;

    public BatchController(BatchService service){
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<BatchDTO> create(@Valid @RequestBody BatchDTO batchDTO){
        return new ResponseEntity<>(service.create(batchDTO), HttpStatus.CREATED);
    }

    @GetMapping
    public List<BatchDTO> getAll(){
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BatchDTO> getById(@PathVariable Long id){
        return service.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<BatchDTO> update(@PathVariable Long id, @Valid @RequestBody BatchDTO batchDTO){
        return ResponseEntity.ok(service.update(id, batchDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id){
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboardData(){
        return service.getDashboardData();
    }
}
