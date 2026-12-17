/*
 * File Name   : BatchPortalApplication.java
 * Description : Entry point for the Batch Portal Spring Boot application.
 *               Bootstraps auto-configuration, component scanning, and the embedded web server.
 * Author      : Atharv Mahadik
 * Input       : Command-line arguments (String[] args)
 * Output      : Starts the Spring Boot REST API server on port 8080 (default)
 * Dependencies: Spring Boot Starter WebMVC, Spring Boot Starter Data MongoDB
 */
package com.marvellous.batchportal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BatchPortalApplication {

	public static void main(String[] args) {
		SpringApplication.run(BatchPortalApplication.class, args);
	}

}
