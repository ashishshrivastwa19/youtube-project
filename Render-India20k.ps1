$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$env:HYPERFRAMES_FFMPEG_PATH="$PWD\node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe"
$env:HYPERFRAMES_FFPROBE_PATH="$PWD\node_modules\@ffprobe-installer\win32-x64\ffprobe.exe"
$env:HYPERFRAMES_BROWSER_PATH='C:\Program Files\Google\Chrome\Application\chrome.exe'
node scripts/india20k.cjs
if ($LASTEXITCODE) {throw 'Composition failed'}
.\node_modules\.bin\hyperframes.cmd render videos/india20k -o videos/india20k/visuals.mp4 -w 2 --fps 30
if ($LASTEXITCODE) {throw 'Render failed'}
node scripts/phone-audio.cjs
if ($LASTEXITCODE) {throw 'Music and caption generation failed'}
node scripts/phone-notes.cjs
if ($LASTEXITCODE) {throw 'Source listing failed'}
node scripts/phone-mix.cjs
if ($LASTEXITCODE) {throw 'Audio mix failed'}
