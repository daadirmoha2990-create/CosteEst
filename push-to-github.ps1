# Push CosteEst to GitHub
# Run this after: gh auth login

$ErrorActionPreference = "Stop"
Set-Location "$PSScriptRoot"

$gh = "C:\Program Files\GitHub CLI\gh.exe"
$git = "C:\Program Files\Git\bin\git.exe"

Write-Host "Checking GitHub login..."
& $gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host "Run: gh auth login"
    exit 1
}

Write-Host "Creating GitHub repo and pushing..."
& $gh repo create coste-est --public --source=. --remote=origin --push --description "Construction cost estimation platform for Somalia - CosteEst"

if ($LASTEXITCODE -eq 0) {
    $url = & $gh repo view --json url -q .url
    Write-Host "Done! Repository: $url"
} else {
    Write-Host "If repo already exists, try:"
    Write-Host '  gh repo set-default YOUR_USERNAME/coste-est'
    Write-Host "  git push -u origin main"
}
