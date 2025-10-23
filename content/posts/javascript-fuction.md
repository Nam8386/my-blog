+++
date = '2025-09-30T22:20:00+07:00'
draft = false
title = 'Java Function'
+++

# 📘 Kiến thức đầy đủ về JavaScript Function

## 🧠 1. Khái niệm Function trong JavaScript

- **Function** là một khối mã thực hiện một nhiệm vụ cụ thể.
- Có thể **tái sử dụng**, **truyền tham số**, và **trả về giá trị**.
- Là **đối tượng bậc nhất** trong JavaScript: có thể gán cho biến, truyền làm tham số, hoặc trả về từ hàm khác.

---

## 🛠 2. Cách khai báo hàm

### a. Hàm khai báo (Function Declaration)

```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```

### b. Hàm biểu thức (Function Expression)

```javascript
const greet = function(name) {
  return `Hello, ${name}!`;
};
```

### c. Arrow Function (ES6)

```javascript
const greet = (name) => `Hello, ${name}!`;
```

## 📥 3. Truyền tham số và giá trị trả về

- Hàm có thể nhận tham số đầu vào và trả về giá trị đầu ra bằng return.
- Nếu không có return, hàm sẽ trả về undefined.

```javascript
function sum(a, b) {
  return a + b;
}
```

## 🔁 4. Hàm Callback và Higher-Order Function

### a. Callback

```javascript
function processUserInput(callback) {
  const name = "Trần";
  callback(name);
}
```

### b. Higher-order function

```javascript
function multiplier(factor) {
  return function(x) {
    return x * factor;
  };
}
const double = multiplier(2);
```


## 🧩 5. Các khái niệm nâng cao

| Khái niệm   | Mô tả                                                   |
|-------------|----------------------------------------------------------|
| Scope       | Phạm vi biến: local vs global                            |
| Closure     | Hàm ghi nhớ biến từ phạm vi cha                          |
| Hoisting    | Hàm khai báo được "nâng lên" đầu phạm vi                 |
| Recursion   | Hàm gọi lại chính nó                                     |
| IIFE        | Hàm tự gọi ngay khi định nghĩa                           |
| Currying    | Chuyển hàm nhiều tham số thành chuỗi hàm một tham số     |




## 🧪 6. Ví dụ thực tế

### a. Tính tổng mảng số

```javascript
function sumArray(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}
```

### b. Sử dụng callback

```javascript
function greetUser(name, callback) {
  callback(`Xin chào ${name}`);
}
greetUser("Trần", console.log);
```

---


