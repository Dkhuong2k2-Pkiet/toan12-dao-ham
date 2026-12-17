# sua-logo.ps1 — đổi kí hiệu ở trang đầu thành f'(x). Chạy MỘT lần trong thư mục gốc của game.
$u = New-Object Text.UTF8Encoding $false
$f = 'js/game.js'
$t = [IO.File]::ReadAllText($f, $u)
$cu = '<span class="logo-q">f′</span>'
$moi = '<span class="logo-q" style="font-size:4.4rem">f′(x)</span>'
if ($t.Contains($cu)) { $t = $t.Replace($cu, $moi); [IO.File]::WriteAllText($f, $t, $u); Write-Host "Da sua $f" -ForegroundColor Green }
else { Write-Host "CANH BAO: khong tim thay doan can sua trong $f" -ForegroundColor Yellow }
