
package com.smartheat.repository;

import com.smartheat.model.Batch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.Map;

public interface BatchRepository extends JpaRepository<Batch, Long> {

    long countByStatus(String status);

    @Query("SELECT b.furnaceNumber, COUNT(b) FROM Batch b GROUP BY b.furnaceNumber")
    java.util.List<Object[]> countBatchesByFurnace();
}
