/*
 * File Name   : BatchEntryRepository.java
 * Description : Spring Data MongoDB repository interface providing standard CRUD operations
 *               for BatchEntry documents keyed by BSON ObjectId.
 * Author      : Atharv Mahadik
 * Input       : BatchEntry entities and ObjectId identifiers
 * Output      : Persisted/retrieved BatchEntry documents from MongoDB
 * Dependencies: Spring Data MongoDB (MongoRepository)
 */
package com.marvellous.batchportal.repository;

import com.marvellous.batchportal.model.BatchEntry;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BatchEntryRepository extends MongoRepository<BatchEntry, ObjectId>
{
    // Nothing
}








