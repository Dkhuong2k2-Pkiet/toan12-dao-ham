# sua-vi-du.ps1 — đổi ví dụ tên (Thu Vân) và lớp (12A3). Chạy MỘT lần trong thư mục gốc của game.
$u = New-Object Text.UTF8Encoding $false
function Sua($f, $cap) {
  $t = [IO.File]::ReadAllText($f, $u)
  foreach ($k in $cap.Keys) {
    if (-not $t.Contains($k)) { Write-Host "CANH BAO: khong tim thay trong $f : $k" -ForegroundColor Yellow }
    $t = $t.Replace($k, $cap[$k])
  }
  [IO.File]::WriteAllText($f, $t, $u); Write-Host "Da sua $f" -ForegroundColor Green
}
Sua 'js/game.js' ([ordered]@{ 'Ví dụ: Minh Anh' = 'Ví dụ: Thu Vân'; 'Ví dụ: 7A1' = 'Ví dụ: 12A3' })
Sua 'js/giao-vien.js' ([ordered]@{ "'7A1' : '7A2'" = "'12A1' : '12A2'" })
Sua 'giao-vien.html' ([ordered]@{ 'Em là Minh Anh 7A1' = 'Em là Thu Vân 12A3' })
