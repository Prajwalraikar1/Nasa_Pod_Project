### 🔭 NASA APOD Explorer ###

This project contains:

Spring Boot backend (RestTemplate + Caffeine cache)

React frontend (Vite + Tailwind) with proxy to backend

Fetches NASA APOD (Astronomy Picture of the Day)

### 🚀 Run backend locally ###

Requirements: Java 21+, Maven

cd nasa-apod-explorer
mvn -DskipTests package
java -jar target/nasa-apod-explorer-0.0.1-SNAPSHOT.jar

### 💻 Run frontend locally ###

Requirements: Node 18+, npm

cd nasa-apod-frontend
npm install
npm run dev

### ✨ Features ###

View Today’s APOD

Search APOD by Date

Recent APOD Gallery with Image & Video Support

Image Popup with Explanation + Copyright

Responsive UI + Dark Space Theme

Backend Caching with Expiry

### 📦 Tech Stack ###

------------------------------------------------------------
| Layer    | Technology                                    |
|----------|-----------------------------------------------|
| Backend  | Spring Boot, Caffeine Cache, RestTemplate     |
| Frontend | React, Vite, Tailwind CSS                     |
| API      | NASA APOD (https://api.nasa.gov/)             |
------------------------------------------------------------


### 🛠 API Used ###
GET https://api.nasa.gov/planetary/apod?api_key=YOUR_KEY

### 👨‍💻 Developer ###
### Prajwal S. Raikar ###
