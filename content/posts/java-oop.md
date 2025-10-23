+++
date = '2025-09-30T22:55:00+07:00'
draft = false
title = 'Java OOP'
+++

# 🧠 Tóm tắt kiến thức OOP trong Java

## 1. OOP là gì?
- Mô hình lập trình dựa trên đối tượng và lớp.
- Giúp mã nguồn rõ ràng, dễ bảo trì và tái sử dụng.

## 2. 4 đặc tính chính

| Tính chất   | Mô tả                                      |
|------------|---------------------------------------------|
| Đóng gói   | Ẩn dữ liệu, chỉ truy cập qua phương thức    |
| Kế thừa    | Lớp con kế thừa thuộc tính từ lớp cha       |
| Đa hình    | Một hành vi có nhiều cách thực hiện         |
| Trừu tượng | Định nghĩa hành vi mà không cần triển khai  |

## 3. Ví dụ đơn giản

```java
class Person {
  String name;
  void sayHello() {
    System.out.println("Xin chào " + name);
  }
}
```

## 4. Interface vs Abstract Class

| So sánh     | Interface             | Abstract Class           |
|-------------|------------------------|---------------------------|
| Kế thừa     | Có thể kế thừa nhiều interface | Chỉ kế thừa một lớp abstract duy nhất |
| Triển khai  | Không có sẵn (trước Java 8)   | Có thể có triển khai mặc định         |

---

## 📌 Ghi chú thêm

- Interface phù hợp khi bạn muốn định nghĩa một tập hợp hành vi mà nhiều lớp có thể chia sẻ.
- Abstract Class phù hợp khi bạn muốn chia sẻ một phần logic chung và bắt buộc lớp con triển khai phần còn lại.
- Từ Java 8 trở đi, Interface có thể có phương thức mặc định (`default method`) và phương thức tĩnh (`static method`).