# Kế hoạch website cá nhân: Profile + Bán dịch vụ làm web + Bán sản phẩm web

> Phiên bản 2, viết lại theo câu trả lời của bạn. Phong cách giao diện xem `thietke.md`, quy tắc làm việc với Claude Code xem `CLAUDE.md`.

---

## 1. Tóm tắt quyết định

| Hạng mục   | Quyết định                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------- |
| Bán gì     | **Dịch vụ làm web theo yêu cầu** + **sản phẩm có sẵn** (template, source code), khoảng 6 sản phẩm |
| Giá        | Trên 500k, dịch vụ báo giá theo dự án                                                             |
| Khách      | Người Việt và quốc tế, có bán trên **Fiverr**                                                     |
| Ngôn ngữ   | Tiếng Việt + tiếng Anh                                                                            |
| Thanh toán | **QR chuyển khoản (VietQR)** ở giai đoạn đầu                                                      |
| Giao hàng  | Khách **tải file** hoặc **bạn cài đặt/deploy giúp** (khách chọn khi mua)                          |
| Tư cách    | Cá nhân, bán bình thường                                                                          |
| Mục tiêu   | Tìm khách làm web + bán sản phẩm                                                                  |
| Có sẵn     | Ảnh cá nhân, GitHub, Facebook. **Chưa có** portfolio, logo, tên miền                              |
| Blog       | Có (làm ở giai đoạn sau)                                                                          |
| Công nghệ  | **Next.js (React)**, ưu tiên gói miễn phí                                                         |
| Phong cách | Tối giản, sáng/tối (theo `thietke.md`)                                                            |
| Thời gian  | 4–5 giờ mỗi ngày (khoảng 30 giờ mỗi tuần)                                                         |

**Nguyên tắc xuyên suốt:** ra mắt sớm, bán thử, tự động hóa sau. Trang web này vừa là cửa hàng vừa là **sản phẩm chứng minh tay nghề** của bạn, nên chất lượng và tốc độ của nó cũng chính là quảng cáo.

---

## 2. Hai dòng sản phẩm, hai hành trình khách

### 2.1 Sản phẩm có sẵn (template, source code)

```
Xem danh sách → Chi tiết + DEMO trực tiếp → Chọn giấy phép + cách giao
   → Thanh toán QR → Hệ thống xác nhận → Tải file / Bạn cài đặt giúp
```

Khách mua nhanh, cần demo thật, giá rõ ràng, giao ngay.

### 2.2 Dịch vụ làm web theo yêu cầu

```
Xem dịch vụ + dự án đã làm → Gửi yêu cầu báo giá → Bạn tư vấn (Zalo/email)
   → Chốt giá + cọc → Làm việc → Bàn giao
```

Khách cần tin tưởng và trao đổi, không mua trong một lần bấm. Trang cần **form báo giá, bảng gói tham khảo, quy trình rõ ràng**.

### 2.3 Khách quốc tế

- **Dịch vụ:** dẫn về gig trên **Fiverr** (Fiverr lo thanh toán và bảo vệ cả hai bên).
- **Sản phẩm có sẵn:** giai đoạn đầu để khách nước ngoài liên hệ; sau đó dùng nền tảng bán hàng số quốc tế (Lemon Squeezy, Gumroad, Polar hoặc PayPal). Cần kiểm tra nền tảng nào chuyển được tiền về Việt Nam ở thời điểm bạn làm.

> Lưu ý Fiverr: quy định của họ cấm kéo khách ra ngoài nền tảng để giao dịch hoặc thanh toán. Hãy đọc kỹ điều khoản hiện hành, không đặt link trang riêng vào gig hay tin nhắn nhằm mục đích chốt đơn bên ngoài. Trang web của bạn hợp pháp để làm **thương hiệu và portfolio**, giúp người tìm bạn qua Google thấy bạn đáng tin.

---

## 3. Danh sách trang (đa ngôn ngữ `/vi` và `/en`)

Ký hiệu: **P0** bắt buộc ra mắt, **P1** nên có sớm, **P2** làm sau.

### Nhóm giới thiệu và uy tín

| Trang      | Đường dẫn                       | Ưu tiên | Nội dung chính                                                                                                 |
| ---------- | ------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------- |
| Trang chủ  | `/`                             | P0      | Hero (ảnh + câu định vị), 3 dịch vụ chính, sản phẩm nổi bật, dự án tiêu biểu, quy trình, đánh giá, nút báo giá |
| Giới thiệu | `/about`                        | P0      | Câu chuyện, kỹ năng, công nghệ, GitHub, cách làm việc                                                          |
| Dự án      | `/projects`, `/projects/[slug]` | P0      | Từng dự án: ảnh, vấn đề, giải pháp, công nghệ, link demo                                                       |
| Liên hệ    | `/contact`                      | P0      | Zalo, email, Facebook, GitHub, form liên hệ                                                                    |
| Đánh giá   | `/reviews`                      | P1      | Ảnh feedback thật. Ban đầu gộp vào trang chủ                                                                   |
| Blog       | `/blog`, `/blog/[slug]`         | P2      | Bài chia sẻ kỹ thuật và hậu trường, viết bằng MDX                                                              |

### Nhóm dịch vụ

| Trang     | Đường dẫn             | Ưu tiên | Nội dung chính                                                                                               |
| --------- | --------------------- | ------- | ------------------------------------------------------------------------------------------------------------ |
| Dịch vụ   | `/services`           | P0      | Các gói (landing page, web giới thiệu, web bán hàng, tùy chỉnh), "từ X đồng", việc bao gồm                   |
| Báo giá   | `/quote`              | P0      | Form: loại web, tính năng, ngân sách, thời hạn, thông tin liên hệ. Gửi về email/Zalo của bạn và lưu vào CSDL |
| Quy trình | mục trong `/services` | P0      | 5 bước: tư vấn → báo giá → cọc → làm → bàn giao và bảo hành                                                  |

### Nhóm sản phẩm có sẵn

| Trang              | Đường dẫn             | Ưu tiên | Nội dung chính                                                                          |
| ------------------ | --------------------- | ------- | --------------------------------------------------------------------------------------- |
| Danh sách sản phẩm | `/products`           | P0      | Lưới thẻ: ảnh, tên, giá, nhãn, lọc theo loại                                            |
| Chi tiết sản phẩm  | `/products/[slug]`    | P0      | Ảnh, **nút Xem demo**, tính năng, công nghệ, giấy phép, cách giao, hỗ trợ, FAQ, nút mua |
| Thanh toán         | `/checkout/[orderId]` | P1      | Tóm tắt, mã QR, nội dung chuyển khoản, trạng thái chờ xác nhận                          |
| Hoàn tất           | `/order/[orderId]`    | P1      | Trạng thái đơn, nút tải file (sau khi xác nhận), hướng dẫn                              |
| Đơn của tôi        | `/account/orders`     | P2      | Lịch sử đơn, tải lại file                                                               |

### Nhóm tài khoản (làm thật ở giai đoạn 3)

| Trang                             | Đường dẫn                                 | Ưu tiên |
| --------------------------------- | ----------------------------------------- | ------- |
| Đăng nhập, Đăng ký, Quên mật khẩu | `/login`, `/register`, `/forgot-password` | P2      |
| Hồ sơ                             | `/account`                                | P2      |

Khách mua **không bắt buộc có tài khoản** ở giai đoạn đầu: nhập email, nhận link đơn hàng qua email.

### Nhóm chính sách và hỗ trợ

| Trang               | Ưu tiên | Nội dung                         |
| ------------------- | ------- | -------------------------------- |
| Giấy phép sử dụng   | P0      | Xem mục 5                        |
| Hoàn tiền và hỗ trợ | P0      | Xem mục 5                        |
| Điều khoản, Bảo mật | P1      | Dữ liệu thu thập, cách dùng      |
| FAQ                 | P1      | Mua, giấy phép, cài đặt, báo giá |
| 404                 | P1      | Nhẹ nhàng, có nút về trang chủ   |

### Quản trị (chỉ bạn)

| Trang    | Ưu tiên | Nội dung                                                                     |
| -------- | ------- | ---------------------------------------------------------------------------- |
| `/admin` | P2      | Quản lý sản phẩm, đơn hàng (xác nhận tay nếu cần), yêu cầu báo giá, nội dung |

---

## 4. Sơ đồ trang

```
/ (Trang chủ)
├── about
├── services ── quote
├── projects ── [slug]
├── products ── [slug] ── checkout/[orderId] ── order/[orderId]
├── blog ── [slug]
├── reviews
├── contact
├── faq
├── legal: license | refund-support | terms | privacy
├── account: login | register | forgot-password | orders
└── admin
```

Thanh điều hướng: **Logo | Sản phẩm | Dịch vụ | Dự án | Blog | Liên hệ | VI/EN | ☀/🌙 | [Báo giá]**
Footer: liên kết nhanh, mạng xã hội, chính sách, bản quyền.

---

## 5. Gợi ý về giấy phép, hỗ trợ, hoàn tiền (bạn nhờ tư vấn)

> Đây là gợi ý để bạn chỉnh theo thực tế. Không phải tư vấn pháp lý. Nên đọc lại với người có chuyên môn trước khi áp dụng chính thức.

### 5.1 Giấy phép cho sản phẩm có sẵn

| Gói          | Dùng cho                                          | Ghi chú                               |
| ------------ | ------------------------------------------------- | ------------------------------------- |
| **Standard** | 1 website của chính khách hàng                    | Giá cơ bản                            |
| **Extended** | Nhiều website, hoặc dùng làm web cho khách của họ | Giá cao hơn (thường 2–4 lần Standard) |

Điều khoản chung nên có: **được** sửa và tùy biến; **không được** bán lại, chia sẻ lại, đăng lại source gốc hoặc đưa lên kho/marketplace dưới tên khác; bản quyền vẫn thuộc về bạn; có file `LICENSE` trong gói tải về.

### 5.2 Cách giao (khách chọn khi mua)

| Lựa chọn             | Mô tả                                                                      | Giá                                         |
| -------------------- | -------------------------------------------------------------------------- | ------------------------------------------- |
| **Tự tải về**        | File ZIP và hướng dẫn cài đặt                                              | Giá sản phẩm                                |
| **Bạn cài đặt giúp** | Bạn deploy lên hosting của khách, cấu hình tên miền, thay nội dung ban đầu | Phụ thu cố định (ví dụ một mức giá rõ ràng) |

Khi khách chọn "cài đặt giúp", hệ thống tạo thêm một yêu cầu để bạn liên hệ lấy thông tin truy cập. **Không** yêu cầu khách gửi mật khẩu qua tin nhắn thường; dùng tài khoản phụ hoặc mời cộng tác viên.

### 5.3 Hỗ trợ và cập nhật (gợi ý)

- Hỗ trợ lỗi của sản phẩm: **30 ngày** sau mua (qua email/Zalo)
- Cập nhật phiên bản mới: **6–12 tháng**
- Ngoài phạm vi: tùy biến theo ý khách, lỗi do khách tự sửa code, hỗ trợ hosting của bên thứ ba (có thể báo giá riêng)

### 5.4 Hoàn tiền (gợi ý)

- Sản phẩm số đã tải về: **không hoàn tiền** vì không thể thu hồi.
- Hoàn tiền nếu: sản phẩm lỗi nghiêm trọng so với mô tả và không khắc phục được trong **7 ngày**, hoặc khách thanh toán nhưng không nhận được file.
- Vì thế **demo trực tiếp phải chạy tốt**, đó là cách giảm tranh chấp tốt nhất.

### 5.5 Dịch vụ theo yêu cầu

- Cọc **30–50%** trước khi bắt đầu, phần còn lại khi bàn giao.
- Số vòng chỉnh sửa miễn phí (ví dụ 2 vòng), hợp đồng/biên bản ngắn ghi rõ phạm vi.
- Bảo hành sau bàn giao (ví dụ 14–30 ngày cho lỗi phát sinh từ code của bạn).

### 5.6 Gợi ý mức giá hiển thị (bạn tự điều chỉnh)

| Loại                            | Gợi ý cách hiển thị                           |
| ------------------------------- | --------------------------------------------- |
| Template                        | Standard và Extended, giá thấp, dễ quyết định |
| Source code đầy đủ (có backend) | Giá cao hơn, kèm hỗ trợ cài đặt               |
| Landing page theo yêu cầu       | "Từ X đồng"                                   |
| Web giới thiệu doanh nghiệp     | "Từ Y đồng"                                   |
| Web bán hàng, tính năng riêng   | "Báo giá theo yêu cầu"                        |

---

## 6. Công nghệ (ưu tiên miễn phí)

| Lớp                       | Lựa chọn                                                                                                   | Ghi chú                                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Framework                 | **Next.js** (App Router) + **TypeScript**                                                                  | SEO tốt, có API route cho webhook, bạn đã quen                                                       |
| Giao diện                 | **Tailwind CSS** + biến màu theo `thietke.md`                                                              | Gọn, đồng bộ, dễ làm sáng/tối                                                                        |
| Sáng/tối                  | **next-themes**                                                                                            | Tự theo hệ thống, nhớ lựa chọn, không nháy màu                                                       |
| Đa ngôn ngữ               | **next-intl**, đường dẫn `/vi` và `/en`                                                                    | Nội dung dịch lưu trong file JSON                                                                    |
| Blog                      | **MDX** trong repo                                                                                         | Không cần CSDL cho blog                                                                              |
| CSDL, đăng nhập, lưu file | **Supabase** (Postgres, Auth, Storage)                                                                     | Gói miễn phí. Lưu ý: dự án không hoạt động lâu có thể bị tạm dừng, cần kiểm tra điều khoản hiện hành |
| Kiểm tra dữ liệu          | **zod**                                                                                                    | Dùng cho form và webhook                                                                             |
| Email                     | **Resend** hoặc tương đương                                                                                | Gửi link đơn hàng, xác nhận báo giá. Có gói miễn phí                                                 |
| Thanh toán QR             | **VietQR** (giai đoạn 1: tạo QR kèm nội dung), **SePay** hoặc **PayOS** (giai đoạn 2: webhook tự xác nhận) | Kiểm tra điều kiện cho cá nhân và giới hạn gói miễn phí tại thời điểm đăng ký                        |
| Hosting                   | **Netlify** hoặc **Cloudflare**                                                                            | Xem lưu ý dưới                                                                                       |
| Tên miền                  | Mua sau, tạm dùng tên miền phụ miễn phí                                                                    | Tên miền riêng làm trang đáng tin hơn, chi phí nhỏ hằng năm                                          |
| Theo dõi                  | **Plausible** (trả phí) hoặc **Umami** tự host, hoặc Cloudflare Web Analytics                              | Đo số lượt xem và nút bấm                                                                            |

**Lưu ý hosting:** gói miễn phí "Hobby" của Vercel thường chỉ dành cho **mục đích phi thương mại**. Vì bạn bán hàng, nên chọn Netlify hoặc Cloudflare (cho phép dùng thương mại ở gói miễn phí, hãy xác nhận lại điều khoản hiện hành), hoặc chuyển Vercel Pro về sau.

---

## 7. Mô hình dữ liệu (rút gọn)

| Bảng        | Trường chính                                                                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `products`  | id, slug, tên (vi/en), mô tả (vi/en), loại, giá standard, giá extended, phí cài đặt giúp, link demo, ảnh, đường dẫn file, trạng thái              |
| `orders`    | id, mã đơn ngắn, email, sản phẩm, giấy phép, cách giao, tổng tiền, trạng thái (`chờ thanh toán` / `đã thanh toán` / `đã giao` / `hủy`), thời gian |
| `payments`  | id, đơn, số tiền, mã giao dịch ngân hàng, thời gian, nguồn (webhook/tay)                                                                          |
| `downloads` | id, đơn, số lần tải, hạn link                                                                                                                     |
| `quotes`    | id, tên, email, loại web, tính năng, ngân sách, thời hạn, ghi chú, trạng thái                                                                     |
| `profiles`  | id người dùng, tên, email (giai đoạn 3)                                                                                                           |

Bật **Row Level Security** cho mọi bảng. Khách chỉ đọc được đơn của chính mình.

---

## 8. Luồng thanh toán QR

**Giai đoạn 1 (thủ công, ra mắt nhanh):**

1. Khách chọn sản phẩm, nhập email, chọn giấy phép và cách giao
2. Hệ thống tạo đơn có **mã đơn** (ví dụ `WEB1234`)
3. Hiện QR VietQR đúng số tiền, nội dung chuyển khoản = mã đơn
4. Khách chuyển khoản, bạn nhận thông báo và **xác nhận tay** trong admin hoặc qua email
5. Khách nhận email có link tải

**Giai đoạn 2 (tự động):**

1. Dịch vụ như SePay/PayOS gửi **webhook** khi có tiền vào
2. Server **kiểm tra chữ ký/khóa bí mật**, đối chiếu số tiền và mã đơn
3. Tự đổi trạng thái đơn, tự gửi email và mở link tải
4. Trường hợp lệch số tiền hoặc sai nội dung: đánh dấu "cần xem tay"

**Giao file an toàn:**

- File lưu ở kho **riêng tư**, không công khai
- Chỉ tạo **link ký có hạn** (ví dụ 24 giờ) sau khi đơn đã thanh toán
- Giới hạn số lần tải, ghi nhật ký tải
- Có thể thêm tên/email người mua vào file giấy phép để cản việc chia sẻ lại

---

## 9. Lộ trình triển khai (4–5 giờ mỗi ngày)

Ước tính theo khoảng 30 giờ mỗi tuần. Con số chỉ mang tính tham khảo, các mốc có thể lệch tùy độ khó của sản phẩm bạn.

### Giai đoạn 0: Chuẩn bị nội dung (3–5 ngày)

Bạn **chưa có portfolio**, nên đây là việc quan trọng nhất, quyết định trang có thuyết phục hay không.

- [ ] Chốt **tên thương hiệu**, câu định vị một dòng, màu nhấn
- [ ] Deploy **demo trực tiếp** cho cả 6 sản phẩm (mỗi cái một đường dẫn riêng, chạy ổn trên điện thoại)
- [ ] Chụp ảnh màn hình (desktop + mobile), quay GIF/video ngắn 10–15 giây cho từng sản phẩm
- [ ] Viết mô tả mỗi sản phẩm bằng tiếng Việt, rồi dịch sang tiếng Anh
- [ ] Chụp ảnh chân dung rõ nét, viết đoạn giới thiệu bản thân
- [ ] Chốt giá, giấy phép, chính sách (theo mục 5)
- [ ] Dọn GitHub: README rõ ràng cho các repo muốn khoe

### Giai đoạn 1: Ra mắt và nhận khách (khoảng 2 tuần)

Mục tiêu: **có người liên hệ và có thể bán thủ công**.

- [ ] Khởi tạo Next.js, TypeScript, Tailwind, theme sáng/tối, đa ngôn ngữ vi/en
- [ ] Layout chung: thanh điều hướng, footer, nút chuyển ngôn ngữ và theme
- [ ] Trang: Trang chủ, Giới thiệu, Dự án, Dịch vụ, Sản phẩm (danh sách và chi tiết có nút demo), Liên hệ, Báo giá, Giấy phép, Hoàn tiền và hỗ trợ
- [ ] Form báo giá và liên hệ gửi email cho bạn, lưu vào CSDL
- [ ] Mua sản phẩm: ở giai đoạn này hiện **mã QR + nút nhắn Zalo** để chốt đơn thủ công
- [ ] SEO cơ bản: tiêu đề, mô tả, ảnh chia sẻ (OG), sitemap, `hreflang` cho vi/en
- [ ] Deploy lên hosting miễn phí, gắn tên miền khi sẵn sàng
- [ ] Tạo hoặc cập nhật gig **Fiverr** và hồ sơ cá nhân cho khớp thương hiệu

### Giai đoạn 2: Thanh toán và giao file tự động (khoảng 2 tuần)

- [ ] Bảng `orders`, `payments`, `downloads`, tạo đơn và mã đơn
- [ ] Trang thanh toán với QR động, trạng thái cập nhật
- [ ] Webhook xác nhận thanh toán, kiểm tra chữ ký
- [ ] Lưu file riêng tư, link tải có hạn, email xác nhận
- [ ] Lựa chọn "bạn cài đặt giúp" kèm biểu mẫu thu thập thông tin an toàn
- [ ] Trang admin tối thiểu: xem đơn, xác nhận tay, gửi lại link

### Giai đoạn 3: Tài khoản, quản trị, khách quốc tế (khoảng 2–3 tuần)

- [ ] Đăng nhập, đăng ký, quên mật khẩu **thật** bằng Supabase Auth (dùng lại phong cách tối giản)
- [ ] Trang "Đơn của tôi", tải lại file, license key
- [ ] Admin đầy đủ: quản lý sản phẩm, đơn, báo giá, đánh giá
- [ ] Khách quốc tế: tích hợp nền tảng thanh toán quốc tế cho sản phẩm có sẵn (sau khi kiểm tra khả năng nhận tiền)
- [ ] Trang Đánh giá, FAQ đầy đủ

### Giai đoạn 4: Tăng trưởng (liên tục)

- [ ] Blog MDX, bài hướng dẫn và so sánh để lên Google
- [ ] Mã giảm giá, bản cập nhật cho người đã mua, email thông báo
- [ ] Case study cho từng dự án dịch vụ
- [ ] Kiểm tra tốc độ, trợ năng, dữ liệu theo dõi và cải thiện tỷ lệ chuyển đổi

---

## 10. Phối hợp với Fiverr

| Việc                    | Cách làm                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Hồ sơ                   | Dùng cùng ảnh, tên và câu định vị với trang web để dễ nhận diện                                                     |
| Gig                     | Tạo 2–3 gig rõ ràng (ví dụ landing page, web portfolio, sửa/tùy biến template), ảnh cover đẹp, có mẫu từ 6 sản phẩm |
| Portfolio               | Đưa ảnh và mô tả dự án từ trang `/projects`                                                                         |
| Tiếng Anh               | Viết tự nhiên, giao ngay, nêu rõ phạm vi và số vòng chỉnh sửa                                                       |
| Giao dịch               | Giữ **toàn bộ giao dịch trong Fiverr** theo quy định của họ                                                         |
| Giá trị của trang riêng | Người tìm bạn trên Google hoặc nhận danh thiếp thấy một thương hiệu chuyên nghiệp, có thể mua template ngay         |

---

## 11. Bảo mật và pháp lý cơ bản

- Khóa bí mật (webhook, Supabase service role, email) chỉ để trong **biến môi trường phía server**, không đưa vào mã phía client
- Kiểm tra chữ ký webhook, kiểm tra dữ liệu bằng zod, giới hạn tần suất cho form
- Bật RLS ở Supabase, file sản phẩm ở kho riêng tư
- Không lưu thông tin thẻ; chỉ dùng cổng có sẵn
- Trang **Bảo mật** nêu rõ dữ liệu thu thập (email, tên, thông tin đơn) và cách dùng
- **Thuế và đăng ký kinh doanh:** bạn đang bán với tư cách cá nhân. Quy định thuế đối với cá nhân bán hàng/dịch vụ trực tuyến có thể thay đổi, bạn nên hỏi cơ quan thuế hoặc kế toán về nghĩa vụ khi doanh thu tăng. Cần tìm hiểu trước khi doanh thu đáng kể.
- Nội dung, ảnh, font, icon trong sản phẩm bán ra phải có giấy phép sử dụng thương mại rõ ràng

---

## 12. Rủi ro và cách giảm

| Rủi ro                                                           | Cách giảm                                                               |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Sa vào làm hệ thống hoàn hảo mà chưa bán được                    | Ra mắt Giai đoạn 1 trước, thanh toán thủ công trước                     |
| Demo lỗi hoặc chậm                                               | Kiểm tra demo mỗi tuần, đặt thông báo khi demo sập                      |
| Bị sao chép và bán lại source                                    | Giấy phép rõ ràng, gắn tên người mua vào file, chỉ giao bản đã đóng gói |
| Khách chuyển khoản sai nội dung                                  | Mã đơn ngắn dễ nhập, QR đã điền sẵn, có hàng đợi "cần xem tay"          |
| Gói miễn phí hết hạn mức hoặc tạm dừng                           | Theo dõi mức dùng, có kế hoạch nâng cấp, sao lưu dữ liệu định kỳ        |
| Quá tải thời gian (làm web, nhận dịch vụ và code trang cùng lúc) | Đặt giới hạn số dự án nhận cùng lúc, chia rõ giờ làm cho từng việc      |

---

## 13. Chỉ số theo dõi

| Chỉ số                                         | Mục tiêu ban đầu              |
| ---------------------------------------------- | ----------------------------- |
| Tốc độ tải trang chủ (4G)                      | dưới 2 giây                   |
| Lighthouse Performance, Accessibility, SEO     | từ 95 trở lên                 |
| Lượt bấm "Xem demo" trên mỗi lượt xem sản phẩm | theo dõi và tăng dần          |
| Số yêu cầu báo giá mỗi tuần                    | theo dõi                      |
| Tỷ lệ từ xem sản phẩm đến tạo đơn              | theo dõi                      |
| Thời gian phản hồi khách                       | dưới 1 giờ trong giờ làm việc |

---

## 14. Các điều còn giả định (bạn kiểm tra và sửa)

1. Tên thương hiệu và tên miền: **chưa có**, cần chốt ở Giai đoạn 0.
2. Mức giá cụ thể từng sản phẩm và từng gói dịch vụ: do bạn quyết định, kế hoạch chỉ gợi ý cấu trúc.
3. Dịch vụ QR (SePay hay PayOS hay chỉ VietQR thủ công): cần đăng ký thử và kiểm tra điều kiện, phí, giới hạn cho cá nhân.
4. Cách nhận tiền từ khách quốc tế cho sản phẩm có sẵn: chưa chốt, làm ở Giai đoạn 3.
5. Quy định sử dụng thương mại của gói hosting miễn phí và các dịch vụ khác: cần đọc lại điều khoản hiện hành khi đăng ký.
6. Khoảng thời gian mỗi giai đoạn chỉ là ước tính, phụ thuộc vào độ phức tạp của 6 sản phẩm và việc chuẩn bị demo.

---

## 15. Bước tiếp theo ngay

1. Chốt **tên thương hiệu** và câu định vị một dòng
2. Làm **Giai đoạn 0**: deploy demo cho 6 sản phẩm, chụp ảnh, viết mô tả
3. Mở Claude Code với `CLAUDE.md` (đã cập nhật) và bắt đầu Giai đoạn 1 từ **khung dự án và layout chung**
