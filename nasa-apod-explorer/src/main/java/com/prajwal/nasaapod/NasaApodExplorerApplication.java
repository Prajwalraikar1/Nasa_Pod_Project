package com.prajwal.nasaapod;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class NasaApodExplorerApplication {

	public static void main(String[] args) {
		SpringApplication.run(NasaApodExplorerApplication.class, args);
	}

}
