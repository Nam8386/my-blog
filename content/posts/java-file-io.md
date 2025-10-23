+++
date = '2025-09-30T22:05:00+07:00'
draft = false
title = 'Java File I/O'
+++

# 📂 Kiến thức đầy đủ về Java File I/O

## 1. Tổng quan

- **File I/O (Input/Output)** trong Java cho phép đọc và ghi dữ liệu từ/đến file.
- Java cung cấp hai gói chính:
  - `java.io`: Cung cấp các lớp cơ bản để thao tác với file và stream.
  - `java.nio.file`: Cung cấp API hiện đại và hiệu quả hơn để xử lý file.

---

## 2. Các loại Stream

| Loại Stream       | Mô tả                                                                 |
|-------------------|------------------------------------------------------------------------|
| Byte Stream       | Xử lý dữ liệu dạng byte (8-bit), dùng `InputStream` và `OutputStream` |
| Character Stream  | Xử lý dữ liệu dạng ký tự Unicode, dùng `Reader` và `Writer`           |
| Buffered Stream   | Tăng hiệu năng bằng cách lưu trữ tạm thời dữ liệu trong bộ đệm        |

---

## 3. Các lớp phổ biến

| Lớp                | Mục đích sử dụng                                                   |
|--------------------|---------------------------------------------------------------------|
| `File`             | Đại diện cho file hoặc thư mục                                     |
| `FileReader`       | Đọc dữ liệu dạng ký tự từ file                                     |
| `FileWriter`       | Ghi dữ liệu dạng ký tự vào file                                    |
| `FileInputStream`  | Đọc dữ liệu dạng byte từ file                                      |
| `FileOutputStream` | Ghi dữ liệu dạng byte vào file                                     |
| `BufferedReader`   | Đọc dữ liệu hiệu quả hơn với bộ đệm                                |
| `BufferedWriter`   | Ghi dữ liệu hiệu quả hơn với bộ đệm                                |
| `Scanner`          | Đọc dữ liệu từ file theo dòng hoặc từ bàn phím                     |
| `Paths`, `Files`   | Lớp tiện ích từ `java.nio.file` để thao tác file hiện đại hơn      |

---

## 4. Ví dụ sử dụng

### 🔹 Tạo và kiểm tra file

```java
File file = new File("data.txt");
if (!file.exists()) {
    file.createNewFile();
}
```

### 🔹 Ghi dữ liệu vào file

```java
FileWriter writer = new FileWriter("data.txt");
writer.write("Xin chào Java I/O!");
writer.close();
```

### 🔹 Đọc dữ liệu từ file

```java
BufferedReader reader = new BufferedReader(new FileReader("data.txt"));
String line;
while ((line = reader.readLine()) != null) {
    System.out.println(line);
}
reader.close();
```

### 🔹 Dùng Scanner để đọc file

```java
Scanner scanner = new Scanner(new File("data.txt"));
while (scanner.hasNextLine()) {
    System.out.println(scanner.nextLine());
}
scanner.close();
```

## 5. Try-with-resources

```java
try (BufferedReader reader = new BufferedReader(new FileReader("data.txt"))) {
    String line;
    while ((line = reader.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException e) {
    e.printStackTrace();
}
```

- Tự động đóng tài nguyên sau khi sử dụng.
- Giúp tránh lỗi quên close() stream.

## 6. Lưu ý khi sử dụng File I/O

- Luôn đóng stream sau khi sử dụng để tránh rò rỉ tài nguyên.
- Kiểm tra quyền truy cập file để tránh lỗi IOException.
- Dùng Buffered stream để cải thiện hiệu năng khi đọc/ghi dữ liệu lớn.
- Ưu tiên try-with-resources để quản lý tài nguyên an toàn.