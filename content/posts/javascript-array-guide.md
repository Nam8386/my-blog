+++
date = '2025-09-30T21:10:00+07:00'
draft = false
title = 'JavaScript Array Guide'
+++

# 📦 Kiến thức đầy đủ về Array trong JavaScript

## 1. Array là gì?

- **Array** là một kiểu dữ liệu dùng để lưu trữ **danh sách các giá trị** trong một biến duy nhất.
- Các phần tử trong mảng được **đánh chỉ số từ 0**.
- Mảng có thể chứa **nhiều kiểu dữ liệu khác nhau**: số, chuỗi, boolean, object, function...

```javascript
const fruits = ["apple", "banana", "cherry"];
```

## 2. Cách khai báo mảng

```javascript
let arr1 = [1, 2, 3];               // Cách phổ biến
let arr2 = new Array(4, 5, 6);      // Dùng constructor
let arr3 = [];                      // Mảng rỗng
```

## 3. Truy cập và thao tác phần tử

- Truy cập: arr[index]
- Thay đổi: arr[index] = newValue
- Độ dài: arr.length

```javascript
let colors = ["red", "green", "blue"];
console.log(colors[0]); // "red"
colors[1] = "yellow";   // Thay "green" thành "yellow"
```

## 4. Các phương thức phổ biến

| Nhóm chức năng        | Phương thức       | Mô tả ngắn gọn                                      | Ví dụ đơn giản                              |
|-----------------------|-------------------|-----------------------------------------------------|---------------------------------------------|
| **Thêm/Xóa phần tử**  | `push()`          | Thêm phần tử vào cuối mảng                          | `arr.push("new")`                           |
|                       | `pop()`           | Xóa phần tử cuối cùng                               | `arr.pop()`                                 |
|                       | `unshift()`       | Thêm phần tử vào đầu mảng                           | `arr.unshift("first")`                      |
|                       | `shift()`         | Xóa phần tử đầu tiên                                | `arr.shift()`                               |
| **Tìm kiếm/Kiểm tra** | `includes()`      | Kiểm tra phần tử có tồn tại                         | `arr.includes("apple")`                     |
|                       | `indexOf()`       | Vị trí đầu tiên của phần tử                         | `arr.indexOf("apple")`                      |
|                       | `lastIndexOf()`   | Vị trí cuối cùng của phần tử                        | `arr.lastIndexOf("apple")`                 |
| **Biến đổi mảng**     | `map()`           | Tạo mảng mới từ mảng cũ                             | `arr.map(x => x * 2)`                       |
|                       | `filter()`        | Lọc phần tử theo điều kiện                          | `arr.filter(x => x > 10)`                  |
|                       | `reduce()`        | Tính toán giá trị duy nhất từ mảng                 | `arr.reduce((a, b) => a + b)`              |
| **Sắp xếp/Đảo ngược** | `sort()`          | Sắp xếp mảng                                        | `arr.sort()`                                |
|                       | `reverse()`       | Đảo ngược thứ tự phần tử                            | `arr.reverse()`                             |
| **Kết hợp/Cắt mảng**  | `concat()`        | Nối mảng                                            | `arr1.concat(arr2)`                         |
|                       | `slice()`         | Cắt mảng (không thay đổi mảng gốc)                 | `arr.slice(1, 3)`                           |
|                       | `splice()`        | Xóa/chèn phần tử (thay đổi mảng gốc)               | `arr.splice(2, 1)`                          |

## 5. Lưu ý khi sử dụng Array trong JavaScript

- JavaScript Array là một **object đặc biệt**, không phải kiểu dữ liệu nguyên thủy.
- Khi dùng `sort()`, hãy cẩn thận vì nó **sắp xếp theo chuỗi Unicode** mặc định. Để sắp xếp số, cần truyền hàm so sánh.
  
```javascript
[10, 2, 5].sort();           // Kết quả: [10, 2, 5] (sai)
[10, 2, 5].sort((a, b) => a - b); // Kết quả: [2, 5, 10]
```


