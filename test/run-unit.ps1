# Runs test/unit.html in headless Edge and prints the results. Exit code 1 if any test fails.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$profile = Join-Path $env:TEMP ('textsnap-unit-' + [guid]::NewGuid())
$srv = Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', (Join-Path $PSScriptRoot 'serve.ps1'), '-Port', '8841' -PassThru -WindowStyle Hidden
. (Join-Path $PSScriptRoot 'cdp.ps1')
$b = Start-TestBrowser $profile 9334
$failed = $true
try {
  [void](Send-Cdp 'Runtime.enable')
  [void](Send-Cdp 'Page.navigate' @{ url = 'http://localhost:8841/test/unit.html' })
  [void](Wait-Js "document.title === 'ALL PASS' || document.title === 'FAILURES'" 60000)
  Invoke-Js "window.__results.map(r => (r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.info ? ' - ' + r.info : '')).join('\n')"
  Get-CdpErrors | ForEach-Object { "console error: $_" }
  $failed = (Invoke-Js 'document.title') -ne 'ALL PASS'
} finally {
  Stop-Process -Id $b.Id -Force -ErrorAction SilentlyContinue; Stop-Process -Id $srv.Id -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 500; Remove-Item $profile -Recurse -Force -ErrorAction SilentlyContinue
}
if ($failed) { 'RESULT: FAILURES'; exit 1 } else { 'RESULT: ALL PASS' }
