$body = @{
    username = "admin"
    password = "admin123"
} | ConvertTo-Json

$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body `
    -SessionVariable session

Write-Host "Login muvaffaqiyatli:" -ForegroundColor Green
$response | ConvertTo-Json

Write-Host "`nCookie ma'lumotlari:" -ForegroundColor Yellow
$session.Cookies.GetCookies("http://localhost:5000") | Format-Table
