package com.smartheat.service;

import com.smartheat.dto.BatchDTO;
import com.smartheat.model.Batch;
import com.smartheat.repository.BatchRepository;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class BatchService {

    private final BatchRepository repository;

    public BatchService(BatchRepository repository){
        this.repository = repository;
    }

    public BatchDTO create(BatchDTO dto){
        Batch batch = mapToEntity(dto);
        Batch savedBatch = repository.save(batch);
        return mapToDTO(savedBatch);
    }

    public List<BatchDTO> getAll(){
        return repository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public Optional<BatchDTO> getById(Long id){
        return repository.findById(id).map(this::mapToDTO);
    }

    public BatchDTO update(Long id, BatchDTO dto){
        return repository.findById(id).map(batch -> {
            batch.setBatchNumber(dto.getBatchNumber());
            batch.setFurnaceNumber(dto.getFurnaceNumber());
            batch.setStartTime(dto.getStartTime());
            batch.setEndTime(dto.getEndTime());
            batch.setStatus(dto.getStatus());
            return mapToDTO(repository.save(batch));
        }).orElseThrow(() -> new RuntimeException("Batch not found with id: " + id));
    }

    public void delete(Long id){
        if(!repository.existsById(id)){
            throw new RuntimeException("Batch not found with id: " + id);
        }
        repository.deleteById(id);
    }

    public Map<String, Object> getDashboardData() {
        Map<String, Object> data = new HashMap<>();
        data.put("totalBatches", repository.count());
        data.put("pendingBatches", repository.countByStatus("PENDING"));
        data.put("completedBatches", repository.countByStatus("COMPLETED"));
        data.put("inProgressBatches", repository.countByStatus("IN_PROGRESS"));
        
        Map<String, Long> furnaceUtilization = new HashMap<>();
        repository.countBatchesByFurnace().forEach(result -> {
            furnaceUtilization.put((String) result[0], (Long) result[1]);
        });
        data.put("furnaceUtilization", furnaceUtilization);
        
        return data;
    }

    private BatchDTO mapToDTO(Batch entity) {
        return BatchDTO.builder()
                .id(entity.getId())
                .batchNumber(entity.getBatchNumber())
                .furnaceNumber(entity.getFurnaceNumber())
                .startTime(entity.getStartTime())
                .endTime(entity.getEndTime())
                .status(entity.getStatus())
                .build();
    }

    private Batch mapToEntity(BatchDTO dto) {
        Batch entity = new Batch();
        entity.setId(dto.getId());
        entity.setBatchNumber(dto.getBatchNumber());
        entity.setFurnaceNumber(dto.getFurnaceNumber());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        entity.setStatus(dto.getStatus());
        return entity;
    }
}
