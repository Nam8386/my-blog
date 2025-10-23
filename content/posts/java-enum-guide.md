+++
date = '2025-09-30T20:30:00+07:00'
draft = false
title = 'Java Enum Guide'
+++


# 🧭 Kiến thức đầy đủ về Enum trong Java

## 1. Enum là gì?

- `Enum` (viết tắt của *enumeration*) là một kiểu dữ liệu đặc biệt trong Java, dùng để định nghĩa tập hợp các hằng số cố định.
- Được giới thiệu từ Java 5, Enum giúp mã nguồn rõ ràng, an toàn kiểu và dễ bảo trì hơn.

---

## 2. Cách khai báo Enum

```java
public enum Day {
  SUNDAY, MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY
}
```

## 3. Sử dụng Enum

```java
Day today = Day.MONDAY;
System.out.println(today); // MONDAY
```

### 🔹 Dùng trong switch-case

```java
switch (today) {
  case MONDAY:
    System.out.println("Đầu tuần rồi!");
    break;
  case FRIDAY:
    System.out.println("Cuối tuần tới!");
    break;
}
```

## 4. Enum nâng cao

### 🔹 Enum với constructor và phương thức

```java
public enum Season {
  SPRING("Xuân"), SUMMER("Hạ"), FALL("Thu"), WINTER("Đông");

  private String vietnameseName;

  Season(String name) {
    this.vietnameseName = name;
  }

  public String getVietnameseName() {
    return vietnameseName;
  }
}

System.out.println(Season.SPRING.getVietnameseName()); // Xuân
```

## 5. Duyệt qua các phần tử Enum

```java
for (Season s : Season.values()) {
  System.out.println(s + " - " + s.getVietnameseName());
}
```

## 6. So sánh Enum

- Enum có thể so sánh bằng == vì chúng là singleton.
- Có thể dùng .ordinal() để lấy vị trí của phần tử.

```java
System.out.println(Day.MONDAY.ordinal()); // 1
System.out.println(Day.MONDAY == Day.SUNDAY); // false
```

## 7. Lưu ý khi dùng Enum

- Enum không thể kế thừa lớp khác nhưng có thể triển khai interface.
- Enum có thể chứa fields, methods, constructors như một class bình thường.
- Không nên dùng == để so sánh tên chuỗi, hãy dùng .name() hoặc .toString().