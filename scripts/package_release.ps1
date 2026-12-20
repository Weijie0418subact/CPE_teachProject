$ErrorActionPreference = 'Stop'
$root = Resolve-Path (Join-Path $PSScriptRoot '..')
$publishDir = Join-Path $root 'publish_win'
$releasesDir = Join-Path $root 'releases'
$stageDir = Join-Path $releasesDir 'stage\CPEAcademy'
$zipPath = Join-Path $releasesDir 'CPEAcademy-Windows-x64.zip'

Write-Host '1. Publishing CPEAcademy.exe (win-x64 single-file)...'
if (Test-Path $publishDir) { Remove-Item $publishDir -Recurse -Force }
dotnet publish (Join-Path $root 'desktop\CPEAcademy.csproj') -c Release -r win-x64 --self-contained false -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true -o $publishDir
if ($LASTEXITCODE -ne 0) { throw 'dotnet publish failed' }

Write-Host '2. Staging release folder...'
if (Test-Path (Join-Path $releasesDir 'stage')) { Remove-Item (Join-Path $releasesDir 'stage') -Recurse -Force }
New-Item -ItemType Directory -Force -Path $stageDir | Out-Null

Copy-Item (Join-Path $publishDir 'CPEAcademy.exe') (Join-Path $stageDir 'CPEAcademy.exe') -Force
Copy-Item (Join-Path $root 'static') (Join-Path $stageDir 'static') -Recurse -Force
Copy-Item (Join-Path $root 'data') (Join-Path $stageDir 'data') -Recurse -Force

$readmeWin = @"
Amber CPE Academy（琥珀書房・CPE C++ 演算法互動學院）— Windows x64 版
========================================================================

【啟動方式】
1. 雙擊 CPEAcademy.exe 即可開啟桌面版互動學院視窗（免開網路連接埠）。
2. 請將 CPEAcademy.exe、static/ 資料夾與 data/ 資料夾保持在同一目錄。

【環境需求】
1. Windows 10 / 11（內建 Microsoft Edge WebView2 Runtime）
2. .NET 10 Desktop Runtime：https://dotnet.microsoft.com/download/dotnet/10.0
3. 至少一種本機 C++ 編譯器：
   - g++（推薦 MSYS2 / MinGW-w64 UCRT64 / Dev-C++ / Code::Blocks）
   - Visual Studio MSVC（cl.exe，需安裝「使用 C++ 的桌面開發」）

【學習建議】
- 初學者可依序從 Unit 1 開始闖關（概念視覺化 → 快問快答 → 語法填空 → 程式重排 → 微實作 → Boss 題）。
- 已有基礎者可直接點選「14 題實戰評測」或左下角「自由探索模式」。
- 學習進度與錯題本自動儲存於 %LocalAppData%\CPEAcademy\progress.json。
"@
Set-Content -Path (Join-Path $stageDir 'README_WINDOWS.txt') -Value $readmeWin -Encoding UTF8

Write-Host '3. Creating CPEAcademy-Windows-x64.zip...'
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Compress-Archive -Path $stageDir -DestinationPath $zipPath -Force
Remove-Item (Join-Path $releasesDir 'stage') -Recurse -Force

Write-Host "DONE! Built $zipPath ($([Math]::Round((Get-Item $zipPath).Length / 1MB, 2)) MB)"
