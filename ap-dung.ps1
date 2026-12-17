# ap-dung.ps1 — chạy MỘT LẦN trong thư mục gốc của game (cùng cấp với index.html), SAU KHI đã chép 3 file
# du-lieu/cot-truyen.js, cau-hoi.js, sinh-cau-hoi.js (và cau-hinh.js) mới vào thư mục du-lieu.
# Cách chạy:  powershell -ExecutionPolicy Bypass -File ap-dung.ps1
$u = New-Object Text.UTF8Encoding $false
function Sua($f, $cap) {
  $t = [IO.File]::ReadAllText($f, $u)
  foreach ($k in $cap.Keys) {
    if (-not $t.Contains($k)) { Write-Host "CANH BAO: khong tim thay trong $f : $k" -ForegroundColor Yellow }
    $t = $t.Replace($k, $cap[$k])
  }
  [IO.File]::WriteAllText($f, $t, $u); Write-Host "Da sua $f"
}
Sua 'js/game.js' ([ordered]@{
  "htq-luu-v1" = "dh12-luu-v1";
  "q.dang === 'cong-tru'" = "q.dang === 'don-dieu'";
  "['luy-thua', 'lt-cung-co-so', 'lt-cua-lt'].includes(q.dang)" = "['tiem-can'].includes(q.dang)";
  "['so-doi', 'nhan-chia', 'dau-ngoac', 'chuyen-ve'].includes(q.dang)" = "['cuc-tri', 'gtln-gtnn'].includes(q.dang)";
  'Vương Quốc<br><em>Hữu Tỉ</em>' = 'Vương Quốc<br><em>Đạo Hàm</em>';
  '<span class="logo-q">ℚ</span>' = '<span class="logo-q">f′</span>';
  'Toán 7' = 'Toán 12';
  'Làng Tập Hợp ℚ' = 'Làng Đơn Điệu';
  'Vương quốc Hữu Tỉ đã được giải cứu' = 'Vương quốc Đạo Hàm đã được giải cứu'
})
Sua 'index.html' ([ordered]@{
  '<title>Vương Quốc Hữu Tỉ</title>' = '<title>Vương Quốc Đạo Hàm</title>';
  'Chương I Số hữu tỉ, Toán 7 Kết nối tri thức với cuộc sống' = 'Chương I Ứng dụng đạo hàm, Toán 12 Kết nối tri thức với cuộc sống'
})
Sua 'giao-vien.html' ([ordered]@{
  'Bảng điều khiển giáo viên · Vương Quốc Hữu Tỉ' = 'Bảng điều khiển giáo viên · Vương Quốc Đạo Hàm';
  'Vương Quốc Hữu Tỉ · Chương I Số hữu tỉ · Toán 7' = 'Vương Quốc Đạo Hàm · Chương I Ứng dụng đạo hàm · Toán 12'
})
Sua 'js/giao-vien.js' ([ordered]@{ "htq-giao-vien-ma" = "dh12-giao-vien-ma"; "htq-giao-vien-truc-tuyen" = "dh12-giao-vien-truc-tuyen" })
Write-Host "Xong. Mo kiem-tra.html de kiem tra ngan hang cau hoi." -ForegroundColor Green
