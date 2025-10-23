+++
date = '2025-09-30T19:54:12+07:00'
draft = false
title = 'Java Thread Guide'
+++

# 🧵 Kiến thức đầy đủ về Thread trong Java

## 1. Thread là gì?

- Thread (luồng) là đơn vị nhỏ nhất của một tiến trình có thể thực thi độc lập.
- Java hỗ trợ đa luồng (multithreading) giúp thực hiện nhiều tác vụ đồng thời.
- Mỗi chương trình Java đều có ít nhất một luồng chính (`main thread`).

---

## 2. Cách tạo Thread

### 🔹 Kế thừa lớp `Thread`

```java
class MyThread extends Thread {
  public void run() {
    System.out.println("Luồng đang chạy...");
  }
}

MyThread t = new MyThread();
t.start(); // KHÔNG dùng t.run()
```

### 🔹 Triển khai Runnable

```java
class MyRunnable implements Runnable {
  public void run() {
    System.out.println("Luồng đang chạy...");
  }
}

Thread t = new Thread(new MyRunnable());
t.start();
```

## 3. Vòng đời của một Thread


| Trạng thái        | Mô tả                                                       |
|-------------------|-------------------------------------------------------------|
| `New`             | Đã tạo nhưng chưa gọi `start()`                             |
| `Runnable`        | Đã gọi `start()`, sẵn sàng chạy                             |
| `Running`         | Đang thực thi                                               |
| `Blocked/Waiting` | Đang chờ tài nguyên hoặc tín hiệu từ luồng khác            |
| `Terminated`      | Đã hoàn thành hoặc bị hủy                                   |

## 4. Các phương thức quan trọng

| Phương thức       | Mô tả                                                       |
|-------------------|-------------------------------------------------------------|
| `start()`         | Bắt đầu luồng, chuyển từ trạng thái `New` sang `Runnable`   |
| `run()`           | Logic thực thi của luồng, được gọi nội bộ khi `start()`     |
| `sleep(ms)`       | Tạm dừng luồng trong thời gian nhất định (tính bằng mili giây) |
| `join()`          | Chờ luồng khác hoàn thành trước khi tiếp tục                |
| `interrupt()`     | Ngắt luồng đang chờ hoặc đang ngủ                           |
| `setPriority()`   | Thiết lập mức ưu tiên cho luồng (giá trị từ 1 đến 10)       |
| `isAlive()`       | Kiểm tra xem luồng còn hoạt động hay đã kết thúc            |

## 5. Lưu ý khi sử dụng Thread

- Luôn dùng start() để chạy luồng, không gọi trực tiếp run().
- Tránh truy cập đồng thời vào tài nguyên chung mà không đồng bộ (synchronized).
- Nên dùng ExecutorService hoặc ThreadPool để quản lý luồng hiệu quả hơn.