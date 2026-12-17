/*
 * File Name   : BatchEntryService.java
 * Description : Service layer encapsulating business logic and delegating CRUD persistence
 *               operations for BatchEntry records to BatchEntryRepository.
 * Author      : Atharv Mahadik
 * Input       : BatchEntry objects or ObjectId identifiers from BatchEntryController
 * Output      : Saved entries, List<BatchEntry>, Optional<BatchEntry>, or deletion confirmation
 * Algorithm   : Delegates persistence operations to Spring Data MongoRepository in O(1) wrapper calls
 * Dependencies: BatchEntryRepository, Spring @Component and @Autowired
 */
package com.marvellous.batchportal.service;

import com.marvellous.batchportal.model.BatchEntry;
import com.marvellous.batchportal.repository.BatchEntryRepository;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
public class BatchEntryService
{
    @Autowired
    private BatchEntryRepository batchEntryRepository;

    // C -> Create -> POST
    // U -> Update -> PUT
    public void saveEntry(BatchEntry batchEntry)
    {
        batchEntryRepository.save(batchEntry);
    }

    // R -> Read -> GET
    public List<BatchEntry>getAll()
    {
        return batchEntryRepository.findAll();
    }

    // R -> Read -> GET
    public Optional<BatchEntry> findById(ObjectId id)
    {
        return batchEntryRepository.findById(id);
    }

    // D -> DELETE -> DELETE
    public void deleteById(ObjectId id)
    {
            batchEntryRepository.deleteById(id);
    }
}






