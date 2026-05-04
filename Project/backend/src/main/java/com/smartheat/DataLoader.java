package com.smartheat;

import com.smartheat.model.Batch;
import com.smartheat.repository.BatchRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner loadData(BatchRepository repo) {
    return args -> {
        System.out.println("🔥 DataLoader Running...");

        if (repo.count() == 0) {
            System.out.println("🔥 Inserting sample data...");

            Batch b1 = new Batch();
            b1.setBatchNumber("HT-001");
            b1.setFurnaceNumber("SQF-01");
            b1.setStatus("COMPLETED");

            Batch b2 = new Batch();
            b2.setBatchNumber("HT-002");
            b2.setFurnaceNumber("SQF-02");
            b2.setStatus("IN_PROGRESS");

            repo.save(b1);
            repo.save(b2);
            }
        };
    }
}