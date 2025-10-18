# Git configuration
git config --global user.name "RealNewsBot"
git config --global user.email "realnews@example.com"

# Initialize git if not already done
if (-not (Test-Path .git)) {
    Write-Host "Git repository initializing..." -ForegroundColor Yellow
    git init
}

# Add remote
$remoteUrl = "https://github.com/akramfarmonov0-cell/realnews-uz.git"
$existingRemote = git config --get remote.origin.url

if ($existingRemote -ne $remoteUrl) {
    Write-Host "Adding remote origin..." -ForegroundColor Yellow
    git remote remove origin 2>$null
    git remote add origin $remoteUrl
}

# Add all files
Write-Host "Adding files..." -ForegroundColor Yellow
git add .

# Check if there are changes to commit
$status = git status --porcelain
if ($status) {
    Write-Host "Committing changes..." -ForegroundColor Yellow
    git commit -m "Real News Uzbekistan - Full project with frontend/backend separation"
} else {
    Write-Host "No changes to commit" -ForegroundColor Green
}

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host "✅ Push completed successfully!" -ForegroundColor Green
