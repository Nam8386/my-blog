+++
# Bài viết metadata
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
date = '{{ .Date }}'
lastmod = '{{ .Date }}'
draft = true

# Mô tả và tóm tắt
description = 'Mô tả ngắn gọn về nội dung bài viết'
summary = 'Tóm tắt chi tiết hơn về bài viết này'

# Phân loại và gắn thẻ
tags = ['tag1', 'tag2']
categories = ['category1']

# Hình ảnh đại diện
featured_image = '/images/default-featured.jpg'
featured_image_alt = 'Mô tả hình ảnh đại diện'

# Tác giả và thông tin
author = 'Trần Văn Thắng'
author_link = 'https://example.com'

# Cài đặt hiển thị
showToc = true
disableShare = false
disableHLJS = false
comments = true

# SEO
keywords = ['keyword1', 'keyword2', 'keyword3']

# Cấu hình Hugo
aliases = []
+++

# {{ replace .File.ContentBaseName "-" " " | title }}

## Giới thiệu

Bắt đầu bài viết với phần giới thiệu ngắn gọn về chủ đề sẽ được thảo luận.

## Nội dung chính

### Phần 1: Tiêu đề phụ

Nội dung của phần đầu tiên...

### Phần 2: Tiêu đề phụ khác

Nội dung của phần thứ hai...

## Kết luận

Tóm tắt lại những điểm chính và đưa ra kết luận.

## Tài liệu tham khảo

- [Liên kết 1](https://example.com)
- [Liên kết 2](https://example.com)
- [Liên kết 3](https://example.com)
