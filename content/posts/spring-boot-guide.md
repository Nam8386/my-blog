+++
date = '2025-09-30T20:45:00+07:00'
draft = false
title = 'Spring Boot Guide'
+++

# 🚀 Hướng dẫn đầy đủ về Spring Boot

## 1. Spring Boot là gì?

- Spring Boot là một phần mở rộng của Spring Framework, giúp xây dựng ứng dụng Java nhanh chóng và dễ dàng.
- Mục tiêu chính:
  - Giảm cấu hình thủ công
  - Tích hợp dễ dàng với các công nghệ khác
  - Hỗ trợ phát triển microservices
- Spring Boot cung cấp embedded server (Tomcat, Jetty...) nên không cần triển khai WAR lên server ngoài.

---

## 2. Tính năng nổi bật

| Tính năng              | Mô tả                                                                 |
|------------------------|----------------------------------------------------------------------|
| Auto Configuration     | Tự động cấu hình dựa trên thư viện có trong classpath               |
| Embedded Server        | Tích hợp sẵn Tomcat/Jetty/Undertow để chạy ứng dụng trực tiếp       |
| Starter Dependencies   | Gói phụ thuộc được đóng gói sẵn theo chức năng (web, JPA, security…)|
| Actuator               | Cung cấp endpoint giám sát ứng dụng (health, metrics, info…)        |
| Spring Initializr      | Công cụ tạo project Spring Boot nhanh chóng qua giao diện web        |

---

## 3. Cấu trúc project Spring Boot

```src/ └── main/ ├── java/ │ └── com.example.demo/ │ └── DemoApplication.java └── resources/ ├── application.properties ├── static/ └── templates/```

## 4. Ví dụ đơn giản

### 🔹 Lớp khởi động

```java
@SpringBootApplication
public class DemoApplication {
  public static void main(String[] args) {
    SpringApplication.run(DemoApplication.class, args);
  }
}
```

### 🔹 Controller đơn giản

```javascript
@RestController
public class HelloController {
  @GetMapping("/hello")
  public String sayHello() {
    return "Xin chào từ Spring Boot!";
  }
}
```

## 5. Lưu ý khi sử dụng Spring Boot


- application.properties hoặc application.yml dùng để cấu hình ứng dụng.

- Có thể dùng @Configuration, @Component, @Service, @Repository để quản lý bean.

- Spring Boot hỗ trợ nhiều công nghệ như JPA, Security, WebSocket, Kafka, v.v.

- Dùng Actuator để theo dõi trạng thái ứng dụng qua các endpoint như /actuator/health.
