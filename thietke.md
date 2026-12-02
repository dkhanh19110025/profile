# Thiết kế lại giao diện Đăng nhập / Đăng ký / Quên mật khẩu

> Tài liệu dành cho Claude Code. Mục tiêu: **tối giản, nhẹ, đẹp, có chế độ sáng/tối**.
> Giữ lại "chất" của bản cũ (floating label, nút gradient, typewriter nhẹ) nhưng bỏ những thứ nặng.

---

## 1. Mục tiêu

| Tiêu chí | Yêu cầu |
|---|---|
| Tối giản | Một thẻ form căn giữa, ít màu, nhiều khoảng trắng |
| Nhẹ | Không video, không canvas hạt, không thư viện ngoài nặng. Tổng JS < 3 KB, CSS < 6 KB |
| Đẹp | Bo góc mềm, bóng đổ nhẹ, một màu nhấn duy nhất, chuyển động tinh tế |
| Sáng/tối | Tự theo hệ thống, có nút chuyển tay, nhớ lựa chọn |
| Truy cập | Dùng được bằng bàn phím, có aria-label, tương phản đủ |

---

## 2. Những gì BỎ so với bản cũ

- Video nền mp4 từ CDN và hiệu ứng blur video
- Canvas 100 hạt bay (`#particles`)
- Parallax theo chuột
- `backdrop-filter` dày, nhiều lớp overlay
- Font Awesome (cả thư viện) và Google Fonts Montserrat
- Captcha gạch ngang, xoay nghiêng
- Lặp mã CSS/JS ở 3 trang

## 3. Những gì GIỮ (làm gọn lại)

- Floating label thuần CSS (`placeholder=" "` + `:not(:placeholder-shown)`)
- Nút hiện/ẩn mật khẩu
- Hiệu ứng vào trang (fade + trượt nhẹ)
- Nút bấm có hover nhấc nhẹ
- Dòng chào gõ chữ (typewriter), ngắn và tắt khi người dùng bật giảm chuyển động
- Thông báo lỗi/thành công không làm form bị nhảy layout

---

## 4. Cấu trúc file

```
/
├── index.html            # Đăng nhập
├── dangky.html           # Đăng ký
├── quenmatkhau.html      # Quên mật khẩu (đổi tên từ dangnhap.html)
├── home.html             # Trang sau đăng nhập (giữ nguyên hoặc làm tối giản)
├── css/
│   └── style.css         # Dùng chung cho mọi trang
└── js/
    └── common.js         # Dùng chung: theme, toggle mật khẩu, typewriter, validate
```

Quy tắc: **mọi trang dùng chung 1 CSS và 1 JS**. Logic riêng từng trang đặt trong thẻ `<script>` nhỏ cuối trang hoặc file `js/<trang>.js` rất ngắn.

---

## 5. Hệ thống thiết kế (Design tokens)

### 5.1 Màu sắc

Dùng CSS variables, đổi theme bằng thuộc tính `data-theme` trên `<html>`.

```css
:root {
  --bg: #f6f7fb;
  --bg-grad: radial-gradient(1200px 600px at 20% -10%, #e4ecff 0%, transparent 60%),
             radial-gradient(900px 500px at 110% 110%, #e0f7fa 0%, transparent 55%);
  --card: #ffffff;
  --text: #0f172a;
  --muted: #64748b;
  --border: #e2e8f0;
  --accent: #3b82f6;
  --accent-2: #06b6d4;
  --accent-ink: #ffffff;
  --danger: #ef4444;
  --success: #16a34a;
  --shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
}

:root[data-theme="dark"] {
  --bg: #0b0f1a;
  --bg-grad: radial-gradient(1000px 500px at 15% -10%, #11204a 0%, transparent 60%),
             radial-gradient(800px 500px at 110% 110%, #082f3a 0%, transparent 55%);
  --card: #121826;
  --text: #e5e7eb;
  --muted: #94a3b8;
  --border: #243044;
  --accent: #60a5fa;
  --accent-2: #22d3ee;
  --accent-ink: #06121f;
  --danger: #f87171;
  --success: #4ade80;
  --shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
}
```

Nguyên tắc: **một màu nhấn** (xanh dương → cyan dạng gradient nhẹ, chỉ dùng cho nút chính, viền focus, link hover). Tất cả còn lại là trung tính.

### 5.2 Kiểu chữ

- Dùng **font hệ thống**, không tải font ngoài:
  `font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;`
- Tiêu đề: 24px, đậm 700, **không** in hoa toàn bộ, `letter-spacing: -0.01em`
- Nhãn/nội dung: 15–16px; chữ phụ: 13–14px, màu `--muted`

### 5.3 Khoảng cách, bo góc, bóng

- Thang khoảng cách: 4 / 8 / 12 / 16 / 24 / 32
- Bo góc: thẻ `16px`, ô nhập `10px`, nút `12px`
- Bóng: chỉ dùng `--shadow`, không dùng quầng sáng neon
- Thẻ form: `max-width: 400px`, padding `32px` (mobile `24px`)

### 5.4 Chuyển động

- Thời lượng: 150–250ms, easing `ease` hoặc `cubic-bezier(.2,.8,.2,1)`
- Chỉ animate `transform` và `opacity` (rẻ cho GPU)
- Bắt buộc tôn trọng giảm chuyển động:

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

---

## 6. Bố cục trang

```
┌──────────────────────────────────────┐
│                          [☀/🌙 nút]  │  ← nút theme cố định góc phải trên
│                                      │
│         ┌──────────────────┐         │
│         │   Tiêu đề        │         │
│         │   Dòng chào      │         │
│         │                  │         │
│         │  [ Tên đăng nhập]│         │
│         │  [ Mật khẩu   👁]│         │
│         │                  │         │
│         │  [  Đăng nhập  ] │         │
│         │  Quên MK | Đăng ký│        │
│         └──────────────────┘         │
└──────────────────────────────────────┘
```

- `body`: `min-height: 100dvh; display: grid; place-items: center; background: var(--bg-grad), var(--bg);`
- **Không dùng `overflow: hidden`** trên body. Dùng `min-height` để form dài (đăng ký) vẫn cuộn được trên màn thấp.
- Nền chỉ là **gradient CSS tĩnh** (2 vệt sáng mờ), không video, không canvas.

---

## 7. Thành phần giao diện

### 7.1 Thẻ form

```css
.card {
  width: min(100% - 32px, 400px);
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow);
  padding: 32px;
  animation: rise .5s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
```

Tuỳ chọn "kính mờ nhẹ": `background: color-mix(in srgb, var(--card) 80%, transparent); backdrop-filter: blur(8px);` — chỉ bật nếu muốn, vẫn phải có `background` đặc làm dự phòng.

### 7.2 Ô nhập có floating label (thuần CSS)

```html
<div class="field">
  <input id="username" type="text" placeholder=" " required autocomplete="username">
  <label for="username">Tên đăng nhập</label>
</div>
```

```css
.field { position: relative; margin-bottom: 20px; }
.field input {
  width: 100%; padding: 18px 14px 8px;
  background: transparent; color: var(--text);
  border: 1px solid var(--border); border-radius: 10px;
  font: inherit; transition: border-color .2s, box-shadow .2s;
}
.field label {
  position: absolute; left: 14px; top: 14px;
  color: var(--muted); pointer-events: none;
  transition: transform .2s, color .2s; transform-origin: left top;
}
.field input:focus { outline: none; border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 22%, transparent); }
.field input:focus + label,
.field input:not(:placeholder-shown) + label {
  transform: translateY(-9px) scale(.78); color: var(--accent);
}
```

- Dùng **viền đủ 4 cạnh** (rõ hơn kiểu gạch chân cũ, dễ chạm trên điện thoại).
- Bỏ icon trái để gọn. Chỉ giữ icon mắt bên phải ô mật khẩu.
- Lỗi từng ô: thêm class `.invalid` đổi viền sang `--danger`.

### 7.3 Nút

```css
.btn {
  width: 100%; padding: 14px; border: 0; border-radius: 12px;
  font: 600 16px/1 inherit; color: var(--accent-ink); cursor: pointer;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  transition: transform .15s, box-shadow .15s, filter .15s;
}
.btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 35%, transparent); }
.btn:active { transform: translateY(0); filter: brightness(.95); }
.btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
```

Bỏ hiệu ứng ripple `::before` (tốn mã, ít giá trị).

### 7.4 Nút hiện/ẩn mật khẩu

- Dùng `<button type="button" class="eye" aria-label="Hiện mật khẩu">` với **SVG inline** (con mắt / mắt gạch), không dùng Font Awesome.
- Khi bật: đổi `type` của input và cập nhật `aria-label`, `aria-pressed`.

### 7.5 Thông báo

- Một thẻ `<p class="msg" role="alert" aria-live="polite">` luôn chiếm sẵn chiều cao (`min-height: 20px`), chỉ đổi `opacity` và màu → form không nhảy.
- Lỗi: `--danger`; thành công: `--success`.

### 7.6 Link phụ

- Dạng chữ thuần, màu `--muted`, hover đổi `--accent` và gạch chân. Bỏ nền "viên thuốc".
- "Quay lại đăng nhập": mũi tên `←` bằng ký tự Unicode, hover dịch trái 3px.

### 7.7 Dòng chào (typewriter)

- Ngắn, ví dụ "Chào mừng bạn quay lại".
- Tốc độ 40–60ms/ký tự, bắt đầu sau 300ms. Giữ `min-height: 1.2em`.
- Nếu `prefers-reduced-motion` thì **hiện thẳng cả câu**, không gõ.
- Dùng `setTimeout` đệ quy hoặc `requestAnimationFrame`; không gõ lặp.

---

## 8. Chế độ Sáng / Tối

### 8.1 Hành vi

1. Lần đầu vào: theo `prefers-color-scheme` của hệ điều hành.
2. Người dùng bấm nút → đổi ngay, lưu `localStorage` khoá `theme` (`light` | `dark`).
3. Lần sau: ưu tiên giá trị đã lưu.
4. **Không bị nháy sai màu khi tải trang**: đặt script nhỏ chạy ngay trong `<head>`, trước khi CSS vẽ.

### 8.2 Script chống nháy (đặt trong `<head>` mỗi trang)

```html
<script>
  (function () {
    try {
      var t = localStorage.getItem("theme");
      if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", t);
    } catch (e) {}
  })();
</script>
```

### 8.3 Nút chuyển theme

```html
<button class="theme-btn" id="themeBtn" type="button" aria-label="Chuyển chế độ sáng/tối">
  <!-- SVG mặt trời + mặt trăng, CSS ẩn/hiện theo data-theme -->
</button>
```

```css
.theme-btn { position: fixed; top: 16px; right: 16px; width: 40px; height: 40px;
  border-radius: 50%; border: 1px solid var(--border); background: var(--card);
  color: var(--text); display: grid; place-items: center; cursor: pointer;
  box-shadow: var(--shadow); transition: transform .2s, background .2s; }
.theme-btn:hover { transform: rotate(15deg); }
:root[data-theme="dark"]  .icon-sun  { display: none; }
:root[data-theme="light"] .icon-moon { display: none; }
```

### 8.4 Logic JS

```js
const root = document.documentElement;
document.getElementById("themeBtn").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});
```

Thêm: `transition: background-color .25s, color .25s, border-color .25s` trên `body`, `.card`, `.field input` để đổi theme mượt. Thêm `<meta name="color-scheme" content="light dark">` trong `<head>`.

---

## 9. JavaScript dùng chung (`js/common.js`)

Chỉ gồm các hàm nhỏ, không phụ thuộc thư viện:

1. `initTheme()`: gắn sự kiện nút theme (phần 8.4).
2. `initPasswordToggle()`: tìm mọi `.eye`, đổi `type` input liền kề.
3. `typewriter(el, text, speed)`: gõ chữ, bỏ qua nếu giảm chuyển động.
4. `showMsg(el, text, type)`: đặt nội dung + class `error|success`, bật `.show`.
5. `validators`: `username (>=4)`, `password (>=6)`, `email`, `phone (đúng 10 số)`.

Xuất ra `window.UI = { typewriter, showMsg, validators }` hoặc dùng ES module (`<script type="module">`).

---

## 10. Nội dung từng trang

### 10.1 Đăng nhập (`index.html`)
- Tiêu đề: "Đăng nhập"; chào: "Chào mừng bạn quay lại"
- Trường: Tên đăng nhập, Mật khẩu (có mắt)
- Nút: "Đăng nhập"
- Link: "Quên mật khẩu?" → `quenmatkhau.html`, "Tạo tài khoản" → `dangky.html`
- Sai thông tin: "Tên đăng nhập hoặc mật khẩu không đúng"

### 10.2 Đăng ký (`dangky.html`)
- Tiêu đề: "Tạo tài khoản"; chào: "Chỉ mất vài giây để bắt đầu"
- Trường: Tên đăng nhập, Mật khẩu, Email, Số điện thoại (`inputmode="numeric"`, `maxlength="10"`, chỉ nhận số)
- **Captcha**: làm gọn thành 1 phép tính đơn giản ("3 + 5 = ?") hoặc bỏ nếu chưa cần; hiển thị chữ bình thường, không gạch ngang/xoay. (Lưu ý: captcha phía client chỉ mang tính minh hoạ.)
- Nút: "Đăng ký"; link: "Đã có tài khoản? Đăng nhập"
- Thành công: thông báo rồi chuyển về `index.html` sau 1.5s

### 10.3 Quên mật khẩu (`quenmatkhau.html`)
- Tiêu đề: "Đặt lại mật khẩu" (**thêm `<h1>`/`<h2>` đang thiếu ở bản cũ**)
- Trường: Tên đăng nhập, Mật khẩu mới (mắt), Xác nhận mật khẩu (mắt)
- Nút: "Đặt lại mật khẩu"; link: "← Quay lại đăng nhập"

> Tài khoản demo cũ (`duykhanh` / `123456`) chỉ dùng thử; ghi chú rõ đây là mock, khi làm thật phải xác thực ở server.

---

## 11. Responsive & truy cập

- Mobile-first. Dưới 480px: thẻ chiếm gần hết chiều ngang, padding 24px, cỡ chữ ô nhập ≥ 16px (tránh iOS tự phóng to).
- Dùng `100dvh` thay `100vh`.
- Mọi input có `<label>` thật, `autocomplete` đúng (`username`, `current-password`, `new-password`, `email`, `tel`).
- Thông báo dùng `role="alert"`. Nút icon có `aria-label`.
- Focus rõ ràng với `:focus-visible`. Tương phản chữ/nền đạt tối thiểu WCAG AA ở cả 2 theme.
- Hỗ trợ Enter để submit, Tab đi đúng thứ tự.

---

## 12. Ngân sách hiệu năng

| Hạng mục | Mục tiêu |
|---|---|
| Tài nguyên ngoài | 0 (không CDN, không font, không video) |
| CSS | < 6 KB (chưa nén) |
| JS | < 3 KB (chưa nén) |
| Ảnh | 0 (chỉ SVG inline) |
| Animation | chỉ `transform`/`opacity` |
| Lighthouse | Performance ≥ 98, Accessibility ≥ 95 |

---

## 13. Việc cần làm (checklist cho Claude Code)

- [ ] Tạo `css/style.css` với tokens sáng/tối, thẻ, field, nút, thông báo, nút theme
- [ ] Tạo `js/common.js` (theme, toggle mật khẩu, typewriter, validate)
- [ ] Viết lại `index.html`, `dangky.html`, `quenmatkhau.html` dùng chung CSS/JS
- [ ] Đổi tên `dangnhap.html` → `quenmatkhau.html`, cập nhật link ở `index.html`
- [ ] Thêm script chống nháy theme vào `<head>` cả 3 trang
- [ ] Xoá video, canvas hạt, parallax, Font Awesome, Google Fonts
- [ ] Giữ nguyên luồng: đăng nhập đúng → `home.html`; đăng ký xong → `index.html`
- [ ] Kiểm tra: 2 theme, mobile 360px, bàn phím, `prefers-reduced-motion`
- [ ] Xoá file CSS/JS cũ (`styles.css`, `register.css`, `forgot-password.css`, `script.js`, `register.js`, `forgot-password.js`) sau khi chạy ổn

---

## 14. Tóm tắt phong cách

> **"Minimal Soft UI"**: một thẻ sạch giữa nền gradient mờ, một màu nhấn xanh–cyan, floating label, chuyển động nhẹ 150–250ms, sáng/tối đổi mượt và nhớ lựa chọn. Không video, không hạt, không thư viện, tải gần như tức thì.
