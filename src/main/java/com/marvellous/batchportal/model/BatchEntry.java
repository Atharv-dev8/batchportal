/*
 * File Name   : BatchEntry.java
 * Description : MongoDB document entity representing a batch record in the "BatchDetails" collection.
 * Author      : Atharv Mahadik
 * Input       : Batch fields (id, name, fees) serialized/deserialized via JSON and MongoDB BSON
 * Output      : Java POJO mapped to the MongoDB "BatchDetails" collection
 * Dependencies: Spring Data MongoDB (@Document), Lombok (@Getter, @Setter), org.bson.types.ObjectId
 */
package com.marvellous.batchportal.model;

import lombok.Getter;
import lombok.Setter;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.core.mapping.Document;
import tools.jackson.databind.annotation.JsonSerialize;
import tools.jackson.databind.ser.std.ToStringSerializer;

@Document(collection = "BatchDetails")
@Getter
@Setter
public class BatchEntry
{
    @JsonSerialize(using = ToStringSerializer.class)
    private ObjectId id;
    private String name;
    private int fees;
}
