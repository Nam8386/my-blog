# Blog Công Nghệ

Blog chia sẻ kiến thức về lập trình và công nghệ thông tin, được xây dựng bằng Hugo với theme Ananke.

## 🚀 Tính năng

- ✅ **Responsive Design**: Tương thích với mọi thiết bị
- ✅ **Dark Mode**: Hỗ trợ chế độ tối
- ✅ **SEO Optimized**: Tối ưu hóa cho công cụ tìm kiếm
- ✅ **Code Highlighting**: Highlight code với syntax highlighting
- ✅ **Table of Contents**: Mục lục tự động cho bài viết dài
- ✅ **Social Sharing**: Chia sẻ lên mạng xã hội
- ✅ **Multi-language Support**: Hỗ trợ tiếng Việt
- ✅ **Fast Loading**: Tối ưu tốc độ tải trang

## 📁 Cấu trúc thư mục

```
my-blog/
├── archetypes/          # Template cho bài viết mới
├── assets/              # CSS, JS tùy chỉnh
│   └── css/
│       └── custom.css   # CSS tùy chỉnh
├── content/             # Nội dung blog
│   ├── posts/          # Các bài viết
│   └── about.md        # Trang giới thiệu
├── static/             # Files tĩnh
│   ├── images/         # Hình ảnh
│   └── favicon.ico     # Favicon
├── themes/             # Theme Hugo
│   └── ananke/         # Theme Ananke
├── hugo.toml           # Cấu hình Hugo
└── README.md           # File này
```

## 🛠️ Cài đặt và Chạy

### Yêu cầu hệ thống
- Hugo Extended (phiên bản 0.100.0+)
- Git

### Cài đặt Hugo

**Windows:**
```bash
# Sử dụng Chocolatey
choco install hugo-extended

# Hoặc tải từ GitHub releases
# https://github.com/gohugoio/hugo/releases
```

**macOS:**
```bash
# Sử dụng Homebrew
brew install hugo
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt install hugo

# Hoặc cài từ Snap
sudo snap install hugo --channel=extended
```

### Chạy blog locally

1. Clone repository:
```bash
git clone <your-repo-url>
cd my-blog
```

2. Chạy server development:
```bash
C:\Hugo\bin\hugo.exe server -D --config "hugo.toml" -s .```

3. Mở browser và truy cập: `http://localhost:1313`

## 📝 Viết bài mới

### Tạo bài viết từ template:

```bash
hugo new posts/tieu-de-bai-viet.md
```

### Cấu trúc front matter:

```yaml
+++
title = 'Tiêu đề bài viết'
date = '2025-01-01'
draft = false
description = 'Mô tả ngắn về bài viết'
tags = ['tag1', 'tag2']
categories = ['Java']
featured_image = '/images/featured.jpg'
+++
```

### Best practices cho bài viết:

1. **Tiêu đề**: Rõ ràng, mô tả chính xác nội dung
2. **Mô tả**: 150-160 ký tự, tối ưu cho SEO
3. **Tags**: 3-5 tags liên quan
4. **Hình ảnh**: Kích thước tối đa 1200px, dung lượng < 500KB
5. **Code blocks**: Sử dụng syntax highlighting
6. **Alt text**: Luôn thêm cho hình ảnh

## 🎨 Tùy chỉnh

### Thay đổi thông tin blog:

Chỉnh sửa file `hugo.toml`:

```toml
title = 'Tên Blog Của Bạn'
baseURL = 'https://your-domain.com'
languageCode = 'vi'

[params]
  description = "Mô tả blog của bạn"
  author = "Tên tác giả"
```

### Tùy chỉnh CSS:

Chỉnh sửa file `assets/css/custom.css` để thay đổi giao diện.

### Thêm menu:

Trong `hugo.toml`:

```toml
[menu]
  [[menu.main]]
    name = "Tên menu"
    url = "/url/"
    weight = 10
```

## 🚀 Deploy

### Netlify (Khuyến nghị):

1. Kết nối repository với Netlify
2. Build command: `hugo --gc --minify`
3. Publish directory: `public`
4. Deploy!

### GitHub Pages:

1. Tạo GitHub Actions workflow
2. Push code lên repository
3. GitHub sẽ tự động build và deploy

### Vercel:

1. Kết nối repository với Vercel
2. Build command: `hugo --gc --minify`
3. Output directory: `public`

## 📊 SEO & Performance

### SEO Checklist:

- ✅ Meta description cho mỗi bài viết
- ✅ Open Graph tags
- ✅ Structured data (JSON-LD)
- ✅ XML sitemap tự động
- ✅ Robots.txt
- ✅ Canonical URLs

### Performance Tips:

- ✅ Minify CSS/JS
- ✅ Optimize images
- ✅ Lazy loading
- ✅ CDN cho static assets
- ✅ Gzip compression

## 🔧 Troubleshooting

### Lỗi thường gặp:

1. **Theme không load**: Kiểm tra theme có trong thư mục `themes/`
2. **CSS không áp dụng**: Chạy `hugo server --disableFastRender`
3. **Images không hiển thị**: Kiểm tra đường dẫn trong `static/images/`

### Debug commands:

```bash
# Chạy với verbose output
hugo server -v

# Build production với debug
hugo --gc --minify -v

# Kiểm tra cấu hình
hugo config
```

## 📚 Tài liệu tham khảo

- [Hugo Documentation](https://gohugo.io/documentation/)
- [Ananke Theme](https://github.com/theNewDynamic/gohugo-theme-ananke)
- [Markdown Guide](https://www.markdownguide.org/)
- [SEO Best Practices](https://developers.google.com/search/docs)

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push lên branch
5. Tạo Pull Request

## 📄 License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

**Happy Blogging! 🎉**
