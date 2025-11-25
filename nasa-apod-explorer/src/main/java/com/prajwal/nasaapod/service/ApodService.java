package com.prajwal.nasaapod.service;

import com.prajwal.nasaapod.dto.ApodResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class ApodService {

    @Value("${nasa.api.key}")
    private String apiKey;

    @Value("${nasa.apod.url}")
    private String apodUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @Cacheable(value = "apodCache", key = "#date")
    public ApodResponse getApodByDate(LocalDate date) {
        String url = String.format("%s?api_key=%s&date=%s", apodUrl, apiKey, date);
        return restTemplate.getForObject(url, ApodResponse.class);
    }

    public ApodResponse getTodayApod() {
        return getApodByDate(LocalDate.now());
    }

    public List<ApodResponse> getRecentApods(int days) {
        List<ApodResponse> list = new ArrayList<>();
        LocalDate today = LocalDate.now();
        for (int i = 0; i < days; i++) {
            LocalDate date = today.minusDays(i);
            list.add(getApodByDate(date));
        }
        return list;
    }
}
