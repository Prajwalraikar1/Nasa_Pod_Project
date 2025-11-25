package com.prajwal.nasaapod.controller;

import com.prajwal.nasaapod.dto.ApodResponse;
import com.prajwal.nasaapod.service.ApodService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/apod")
@CrossOrigin(origins = "http://localhost:5173")
public class ApodController {

    private final ApodService apodService;

    public ApodController(ApodService apodService) {
        this.apodService = apodService;
    }

    @GetMapping("/today")
    public ResponseEntity<ApodResponse> getTodayApod() {
        return ResponseEntity.ok(apodService.getTodayApod());
    }

    @GetMapping("/date")
    public ResponseEntity<ApodResponse> getApodByDate(
            @RequestParam("date")
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate date) {
        return ResponseEntity.ok(apodService.getApodByDate(date));
    }

    @GetMapping("/recent")
    public ResponseEntity<List<ApodResponse>> getRecentApods(
            @RequestParam(name = "days", defaultValue = "10") int days) {
        return ResponseEntity.ok(apodService.getRecentApods(days));
    }
}
