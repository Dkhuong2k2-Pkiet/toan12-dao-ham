# Vương Quốc Đạo Hàm

Game nhập vai ôn tập **Chương I: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số, Toán 12, bộ sách Kết nối tri thức với cuộc sống**.
Học sinh vào vai Hiệp sĩ Toán học, đi qua 5 vùng đất, giải thử thách để đánh bại Quỷ Nhầm Dấu và Phù thủy Tối Ưu Sai.

- 81 câu trong ngân hàng, cùng 9 mẫu câu sinh số ngẫu nhiên (mỗi lượt chơi số trong đề lại khác).
- 8 dạng thử thách: trắc nghiệm, Đúng/Sai, điền đáp số, kéo thả sắp xếp số, trục số, ghép đôi, bắt lỗi sai, sắp xếp bước giải. Ngoài ra có chế độ Đấu trí tính giờ và đánh boss.
- Có XP, cấp độ, vàng, combo, cửa hàng, 17 huy hiệu, Hang Ôn Tập (câu sai được đưa vào để luyện lại) và 3 mức Dễ / Thường / Khó.
- Có mã kết quả để học sinh gửi thầy cô, cùng trang giáo viên hiển thị bảng xếp hạng và thống kê dạng bài cả lớp hay sai.

## Nội dung 5 vùng đất

| Vùng | Bài trong sách |
|---|---|
| Làng Đơn Điệu | Bài 1. Tính đơn điệu và cực trị của hàm số |
| Thành Cao Thấp | Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số |
| Rừng Tiệm Cận | Bài 3. Đường tiệm cận của đồ thị hàm số |
| Núi Khảo Sát | Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số |
| Lâu Đài Ứng Dụng | Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn, và ôn tập Chương I |

Các mẫu câu sinh ngẫu nhiên: cực trị và đơn điệu hàm bậc ba, giá trị lớn nhất nhỏ nhất trên đoạn và của hàm bậc hai, tiệm cận ngang, đứng, xiên, và ba bài toán thực tế (hộp không nắp, hàng rào, lợi nhuận).

---

## 1. Cách mở game

Mở thư mục game, nhấp đúp vào file **`index.html`** để chạy bằng Chrome, Edge hoặc Cốc Cốc. Game không cần mạng và không cần đăng nhập.

Tiến độ được lưu trong trình duyệt của từng máy. Đổi máy hoặc đổi trình duyệt thì sẽ chơi lại từ đầu.

## 2. Các file quan trọng

| File | Dùng để |
|---|---|
| `index.html` | Game |
| `giao-vien.html` | Trang dành cho giáo viên |
| `kiem-tra.html` | Tự kiểm tra ngân hàng câu hỏi |
| `du-lieu/cau-hoi.js` | **Ngân hàng câu hỏi** (thầy cô sửa file này) |
| `du-lieu/cot-truyen.js` | Tên vùng, lời thoại, boss, huy hiệu, cửa hàng, thử thách của từng vùng |
| `du-lieu/sinh-cau-hoi.js` | Các mẫu câu sinh số ngẫu nhiên |
| `du-lieu/cau-hinh.js` | Tên giáo viên, trường, địa chỉ nhận kết quả tự động |
| `js/` | Mã chương trình (không cần sửa) |
| `vendor/` | KaTeX và phông chữ đã đóng gói sẵn |

## 3. Thêm hoặc sửa câu hỏi

Mở `du-lieu/cau-hoi.js` bằng **Notepad++** hoặc **VS Code**, lưu với mã hoá **UTF-8**. Đầu file có hướng dẫn các trường. Cách nhanh nhất là **chép một câu có sẵn cùng dạng rồi sửa lại**.

### Cách viết công thức

Ngân hàng Toán 12 viết công thức bằng **LaTeX đặt trong `$...$`**. Trong file `.js`, mỗi dấu `\` phải viết thành `\\`.

| Muốn hiện | Viết |
|---|---|
| $y=x^3-3x$ | `$y=x^3-3x$` |
| phân số | `$\\dfrac{2x+1}{x-1}$` |
| đạo hàm $y'$ | `$y'=3x^2-3$` |
| khoảng $(-\infty;2)$ | `$(-\\infty;2)$` |
| tập số thực $\mathbb{R}$ | `$\\mathbb{R}$` |
| giới hạn | `$\\lim_{x\\to+\\infty}f(x)$` |
| chữ đậm | `**tăng dần**` |

Riêng các dạng **sắp xếp số, trục số, bắt lỗi sai** thì trường `so`, `diem`, `tu`, `den`, `buoc`, `dau` viết bằng biểu thức số thường, không dùng `$`. Ví dụ `"(-3)^3-3*(-3)"`, `"3/2"`, `"2x+4=0"`. Máy tự tính các biểu thức này.

### Ví dụ: thêm một câu điền đáp số

```js
{ id: "V2-17", vung: 2, loai: "dien", dang: "gtln-gtnn", muc: 1,
  de: "Tìm giá trị nhỏ nhất của hàm số $y=x^2+6x+10$ trên $\\mathbb{R}$.", dapAn: "1",
  loiGiai: ["$y=(x+3)^2+1\\ge 1$, dấu bằng khi $x=-3$.", "Giá trị nhỏ nhất là $1$."],
  loiSai: "Lấy $x=-3$ làm giá trị nhỏ nhất." },
```

- `dapAn` chỉ nhận số: `-2`, `3/2`, `0,5`. Học sinh viết `1,5` hay `3/2` đều được chấm đúng.
- Mỗi câu nhớ có dấu phẩy `,` ở cuối khối `{ ... }` (trừ câu cuối cùng).
- `dang` là một trong: `khai-niem`, `don-dieu`, `cuc-tri`, `gtln-gtnn`, `tiem-can`, `khao-sat`, `thuc-te`.

### Sau khi sửa: luôn mở `kiem-tra.html`

Trang này:
- báo lỗi khi thiếu trường, trùng mã câu, trùng phương án, đáp án điền không phải số, công thức viết sai cú pháp, sắp xếp/trục số/bắt lỗi không hợp lệ;
- chạy thử mỗi mẫu câu ngẫu nhiên nhiều lần;
- liệt kê "câu cần soát tay": các câu viết công thức bằng LaTeX mà máy không tự tính lại được. **Thầy cô cần đọc lại các câu này.**

Kết quả khi bàn giao: 81 câu, 0 lỗi; 5.400 câu sinh ngẫu nhiên, 0 lỗi.

## 4. Đưa lên GitHub Pages để gửi link cho học sinh

1. Tạo repository **Public** tại <https://github.com> (ví dụ `toan12-dao-ham`).
2. Bấm **uploading an existing file**, kéo thả các file và thư mục của game vào (thư mục phải **kéo thả**, không dùng nút chọn file). Có thể tải làm nhiều đợt, mỗi đợt bấm **Commit changes**.
3. Vào **Settings → Pages**, ở *Branch* chọn `main` và `/ (root)`, bấm **Save**.
4. Sau 1–2 phút, link game có dạng `https://<tên-tài-khoản>.github.io/toan12-dao-ham/`, trang giáo viên là `…/giao-vien.html`.

Khi sửa câu hỏi, chỉ cần tải lại file `du-lieu/cau-hoi.js` (ghi đè file cũ).

## 5. Nhận kết quả TỰ ĐỘNG khi học sinh chơi ở nhà (Google Sheets)

Mặc định `urlKetQua` trong `du-lieu/cau-hinh.js` để **trống**, học sinh gửi kết quả bằng mã. Muốn nhận tự động, tạo một bảng tính **mới** (không dùng lại bảng của game khác để khỏi lẫn dữ liệu):

1. Vào <https://sheets.google.com>, tạo bảng tính mới.
2. Chọn **Tiện ích mở rộng → Apps Script**, xoá mã có sẵn, dán toàn bộ nội dung file `cong-cu/google-apps-script.gs`.
3. Đổi `doi-mat-khau-nay` ở dòng `MAT_KHAU_GIAO_VIEN` thành mật khẩu riêng, bấm **Lưu**.
4. Bấm **Triển khai → Tùy chọn triển khai mới**, chọn **Ứng dụng web**: *Thực thi với tư cách* **Tôi**, *Ai có quyền truy cập* **Bất kỳ ai**. Bấm **Triển khai** và cấp quyền cho tài khoản của mình.
5. Chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`), dán vào `urlKetQua` trong `du-lieu/cau-hinh.js`, rồi tải file đó lên GitHub.
6. Mở trang giáo viên, dán URL và mật khẩu ở mục **1. Kết quả tự động**, bấm **Tải kết quả**.

Lưu ý: ai biết URL cũng có thể gửi dữ liệu vào, nên coi bảng xếp hạng là công cụ tạo động lực, không dùng làm điểm kiểm tra chính thức.

## 6. Dùng trang giáo viên

1. Học sinh vào **Hồ sơ**, bấm **Chép mã** và gửi qua Zalo hoặc Messenger. Mã có dạng `HT1-xxxx.yyyyyy`.
2. Thầy cô mở `giao-vien.html`, dán tất cả tin nhắn vào ô (lẫn chữ khác cũng được), bấm **Xem bảng xếp hạng**.
3. Trang hiển thị bảng xếp hạng theo XP rồi đến số sao, thống kê dạng bài cả lớp hay sai, và nút **Tải bảng (CSV)** để mở bằng Excel.
4. Mỗi học sinh chỉ giữ mã mới nhất. Mã bị gõ sai hoặc bị sửa sẽ được báo lỗi.

Mã kết quả không phải mã bảo mật: học sinh rành máy tính vẫn có thể tạo mã giả.

## 7. Cơ chế game (tóm tắt)

- **Lớp nhân vật:** Chiến binh (7 tim), Pháp sư (2 gợi ý miễn phí mỗi thử thách), Thám hiểm (loại 1 đáp án sai mỗi thử thách), Thợ rèn (lần sai đầu tiên không mất tim).
- **Mỗi vùng:** 4 thử thách thường, 1 Đấu trí 60 giây và 1 mini-boss. Phải hạ mini-boss mới mở được vùng sau. Vùng 5 có boss cuối hai giai đoạn.
- **Qua một thử thách:** đúng ít nhất một nửa số câu và không hết tim. Không sai câu nào được 3 sao, sai 1 câu được 2 sao.
- **Hết tim hoặc chưa đạt:** em được hồi sinh, xem lại lời giải các câu sai rồi thử lại mà không mất gì.
- **Sau mỗi câu:** hiện đáp án, lời giải từng bước, và lỗi sai thường gặp nếu em làm sai.

## 8. Bản quyền

- Mã nguồn và nội dung câu hỏi: tự viết cho dự án này.
- [KaTeX](https://katex.org): giấy phép MIT (xem `vendor/katex/LICENSE`).
- Phông chữ Baloo 2 và Nunito: giấy phép SIL Open Font License.
- Hình ảnh trong game là emoji của hệ điều hành và hình vẽ bằng CSS, không dùng hình ảnh có bản quyền.
