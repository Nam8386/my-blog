+++
date = '2025-09-30T21:50:00+07:00'
draft = false
title = 'Javascript Closures'
+++

# 🔒 Closures trong JavaScript

## 1. Closures là gì?

- Closure là một hàm có thể truy cập các biến trong phạm vi của hàm cha, ngay cả khi hàm cha đã kết thúc thực thi.
- Đây là một đặc điểm mạnh mẽ của JavaScript, giúp ghi nhớ môi trường nơi hàm được tạo ra.

---

## 2. Ví dụ đơn giản

```javascript
function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();
counter(); // 1
counter(); // 2
```

- Hàm inner() là một closure vì nó truy cập biến count trong outer() dù outer() đã kết thúc.

# 3. Ứng dụng của Closures trong JavaScript

Closures là một khái niệm mạnh mẽ trong JavaScript, giúp bạn viết mã linh hoạt và bảo mật hơn. Dưới đây là các mục đích phổ biến khi sử dụng closures:

| Mục đích            | Mô tả                                                                 |
|---------------------|------------------------------------------------------------------------|
| Tạo biến private     | Giúp bảo vệ dữ liệu khỏi bị truy cập trực tiếp từ bên ngoài           |
| Ghi nhớ trạng thái   | Lưu trữ giá trị giữa các lần gọi hàm                                 |
| Callback & async     | Dùng trong xử lý bất đồng bộ như `setTimeout`, `fetch`, `Promise`     |
| Module pattern       | Tổ chức mã theo kiểu đóng gói, dễ bảo trì                             |

---

📌 **Ví dụ minh họa – Tạo biến private bằng closure:**

```javascript
function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    getCount: () => count
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.getCount());  // 1
```

# 4. Lưu ý khi sử dụng Closures

- Closures có thể gây rò rỉ bộ nhớ nếu giữ tham chiếu đến biến không cần thiết.
- Dễ gây hiểu nhầm về phạm vi biến nếu không nắm rõ cách hoạt động của scope.
- Closures hoạt động tốt với let và const hơn là var trong vòng lặp.