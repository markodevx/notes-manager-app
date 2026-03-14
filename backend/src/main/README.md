# Notes App Manager Backend

Spring Boot backend for the Notes App Manager project.

## Tech Stack

- Java 21
- Spring Boot 3
- Spring Security
- JWT authentication
- Spring Data JPA
- PostgreSQL
- Flyway
- Maven

## What it does

- User register / login / logout
- HTTP-only JWT cookie authentication
- Personal notes CRUD
- Search, sorting, pagination
- Admin settings, notes, and activity logs

## Requirements

- Java 21
- Maven
- PostgreSQL
dsfd###
## Configuration

Update `src/main/resources/application.yml` with your local PostgreSQL settings.

## Run on Windows

mvnw spring-boot:run

## Run on Linux

mvnw spring-boot:run

## Run tests

mvnw test