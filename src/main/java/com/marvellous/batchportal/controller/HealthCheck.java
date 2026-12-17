/*
 * File Name   : HealthCheck.java
 * Description : Health check REST controller verifying that the application server is running.
 * Author      : Atharv Mahadik
 * Input       : HTTP GET request to /Check
 * Output      : Plain text status string ("Marvellous Full Stack Portal is Live")
 * Dependencies: Spring WebMVC (@RestController, @GetMapping)
 */
package com.marvellous.batchportal.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "*")
@RestController
public class HealthCheck
{
    @GetMapping("Check")
    public String Check()
    {
        return "Marvellous Full Stack Portal is Live";
    }

}
