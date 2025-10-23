+++
date = '2025-09-30T20:55:00+07:00'
draft = false
title = 'Javascript Closures Purpose'
+++

# 🔒 Closures trong JavaScript

## 1. Closures là gì?

- Closure là một hàm có thể truy cập các biến trong phạm vi của hàm cha, ngay cả khi hàm cha đã kết thúc thực thi.
- Đây là một đặc điểm mạnh mẽ của JavaScript, giúp ghi nhớ môi trường nơi hàm được tạo ra.

---

## 2. Mục đích sử dụng Closures

| Mục đích            | Mô tả                                                                 |
|---------------------|------------------------------------------------------------------------|
| Tạo biến private     | Giúp bảo vệ dữ liệu khỏi bị truy cập trực tiếp từ bên ngoài           |
| Ghi nhớ trạng thái   | Lưu trữ giá trị giữa các lần gọi hàm                                 |
| Callback & async     | Dùng trong xử lý bất đồng bộ như `setTimeout`, `fetch`, `Promise`     |
| Module pattern       | Tổ chức mã theo kiểu đóng gói, dễ bảo trì                             |

---

## 3. Ví dụ minh họa cho từng mục đích

### 🔹 Tạo biến private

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

### 🔹 Ghi nhớ trạng thái

```javascript
function remember(message) {
  return function() {
    console.log("Bạn đã nói: " + message);
  };
}

const say = remember("Closures rất hữu ích!");
say(); // Bạn đã nói: Closures rất hữu ích!
```

### 🔹 Callback & async

```javascript
function delayedGreeting(name) {
  setTimeout(function() {
    console.log("Xin chào, " + name);
  }, 1000);
}

delayedGreeting("Trần"); // Sau 1 giây: Xin chào, Trần`
```

### 🔹 Module pattern

```javascript
const UserModule = (function() {
  let username = "Trần";

  function getUsername() {
    return username;
  }

  return {
    getUsername
  };
})();

console.log(UserModule.getUsername()); // Trần
```

## 4. Lưu ý khi sử dụng Closures

- Closures có thể gây rò rỉ bộ nhớ nếu giữ tham chiếu đến biến không cần thiết.
- Dễ gây hiểu nhầm về phạm vi biến nếu không nắm rõ cách hoạt động của scope.
- Closures hoạt động tốt với let và const hơn là var trong vòng lặp.