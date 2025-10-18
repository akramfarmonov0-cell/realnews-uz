$body = @{
    username = "admin"
    password = "admin123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -ContentType "application/json" -Body $body

Write-Host "Admin yaratildi:" -ForegroundColor Green
$response | ConvertTo-Json
