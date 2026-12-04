# End-to-end test in headless Edge with a fake camera, following the acceptance test:
# wait while a corner is outside -> capture exactly once when steady -> editable text -> correct a word ->
# Copy text -> clipboard holds the correction -> Reset / New scan -> camera ready.
# Then: unsaved-edit question, flashlight without hardware, appearance, About, camera refused,
# and the whole scan again with the web server switched off (offline).
param([string]$Shots = $env:TEMP)
$ErrorActionPreference = 'Stop'
$video = Join-Path $env:TEMP 'textsnap-page.y4m'
if (-not (Test-Path $video)) { & (Join-Path $PSScriptRoot 'make-fake-camera.ps1') -Out $video | Out-Null }
$port = 8842; $origin = "http://localhost:$port"
$profile = Join-Path $env:TEMP ('textsnap-e2e-' + [guid]::NewGuid())
$serve = { Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', (Join-Path $PSScriptRoot 'serve.ps1'), '-Port', $port -PassThru -WindowStyle Hidden }
$srv = & $serve
. (Join-Path $PSScriptRoot 'cdp.ps1')
$b = Start-TestBrowser $profile 9335 @('--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', "--use-file-for-fake-video-capture=$video")
$fails = 0
function Check([string]$Name, [bool]$Ok, [string]$Info = '') { if (-not $Ok) { $script:fails++ }; "{0} {1}{2}" -f ($(if ($Ok) { 'PASS' } else { 'FAIL' })), $Name, $(if ($Info) { " - $Info" } else { '' }) }
function Shot([string]$Name) { $p = Send-Cdp 'Page.captureScreenshot' @{ format = 'png' }; [IO.File]::WriteAllBytes((Join-Path $Shots "textsnap-$Name.png"), [Convert]::FromBase64String($p.data)) }
$expected = 'The museum opens every morning at nine and closes after sunset. Visitors may borrow a printed guide from the front desk. Please return the guide before you leave the building. Photography is allowed in most rooms, but flash is not permitted near the older paintings.'
function Score([string]$Text) {
  $want = [regex]::Matches($expected.ToLower(), '[a-z]+') | ForEach-Object Value
  $have = [regex]::Matches($Text.ToLower(), '[a-z]+') | ForEach-Object Value
  $set = @{}; $have | ForEach-Object { $set[$_] = 1 }
  $found = @($want | Where-Object { $set[$_] }).Count; $junk = @($have | Where-Object { $want -notcontains $_ }).Count
  "$found of $($want.Count) words found, $junk unexpected"
}
$waitText = "(() => { const o = document.getElementById('out'); return (!o.disabled && o.value) || !document.getElementById('noText').hidden; })()"

try {
  [void](Send-Cdp 'Runtime.enable')
  [void](Send-Cdp 'Page.enable')
  [void](Send-Cdp 'Emulation.setFocusEmulationEnabled' @{ enabled = $true })
  [void](Send-Cdp 'Emulation.setDeviceMetricsOverride' @{ width = 390; height = 844; deviceScaleFactor = 2; mobile = $true })
  [void](Send-Cdp 'Browser.grantPermissions' @{ origin = $origin; permissions = @('clipboardReadWrite', 'clipboardSanitizedWrite') })
  [void](Send-Cdp 'Page.navigate' @{ url = "$origin/" })

  '--- 1. Auto scan waits while a corner is outside the frame'
  [void](Wait-Js "document.getElementById('prompt').textContent === 'Move back to fit the page'" 15000)
  Shot 'scanner-corner-out'
  $c = Invoke-Js "document.body.dataset.captures || '0'"
  Check 'prompt says "Move back to fit the page" while a corner is out' $true
  Check 'nothing captured while a corner is out' ($c -eq '0') "captures=$c"
  Check 'starts in Auto Scan mode' ((Invoke-Js "document.getElementById('auto').getAttribute('aria-pressed')") -eq 'true')
  $prompts = @{}
  $sw = [Diagnostics.Stopwatch]::StartNew()
  while ($sw.ElapsedMilliseconds -lt 20000 -and (Invoke-Js "document.body.dataset.captures || '0'") -eq '0') {
    $prompts[(Invoke-Js "document.getElementById('prompt').textContent")] = 1
    if ((Invoke-Js "!document.getElementById('countdown').hidden") -and -not $shotTaken) { Shot 'scanner-steady'; $shotTaken = $true }
    Start-Sleep -Milliseconds 60
  }
  Check 'showed "Hold steady" before capturing' ($prompts.ContainsKey('Hold steady')) ("prompts seen: " + (($prompts.Keys | Sort-Object) -join ' | '))

  '--- 2. Captures exactly once and shows editable text'
  Check 'captured once the page was whole and steady' ((Invoke-Js "document.body.dataset.captures") -eq '1')
  Start-Sleep -Seconds 3
  Check 'still exactly one capture 3 s later (scanner paused)' ((Invoke-Js "document.body.dataset.captures") -eq '1')
  Check 'camera stopped while reviewing' (Invoke-Js "document.getElementById('video').srcObject === null")
  Check 'Text screen is showing' (Invoke-Js "!document.getElementById('textScreen').hidden && document.getElementById('scanner').hidden")
  [void](Wait-Js $waitText 120000 250)
  $text = Invoke-Js "document.getElementById('out').value"
  Shot 'text'
  Check 'text was read' ([bool]$text) (Score $text)
  "    read: $($text -replace "`n", ' / ')"
  Check 'text is editable' (Invoke-Js "!document.getElementById('out').disabled && !document.getElementById('out').readOnly")

  '--- 3. Correct a word, Copy text, clipboard holds the correction'
  $word = Invoke-Js "(document.getElementById('out').value.match(/[A-Za-z]{5,}/) || [''])[0]"
  [void](Invoke-Js "(() => { const o = document.getElementById('out'), i = o.value.indexOf('$word'); o.focus(); o.setSelectionRange(i, i + '$word'.length); return true; })()")
  [void](Send-Cdp 'Input.insertText' @{ text = 'Corrected' })
  $edited = Invoke-Js "document.getElementById('out').value"
  Check "typed a correction ('$word' -> 'Corrected')" ($edited.Contains('Corrected'))
  Invoke-Tap '#copy'
  Start-Sleep -Milliseconds 300
  Check 'button briefly shows "Copied"' ((Invoke-Js "document.getElementById('copy').textContent") -like 'Copied*')
  # Windows stores line breaks in the clipboard as CR LF; compare the text itself
  $clip = (Invoke-Js "navigator.clipboard.readText()") -replace "`r`n", "`n"
  Check 'clipboard holds the edited text, correction included' ($clip -eq $edited -and $clip.Contains('Corrected')) $(if ($clip -ne $edited) { 'clipboard: ' + ($clip -replace "`n", ' / ') })
  Start-Sleep -Milliseconds 2200
  Check 'button returns to "Copy text"' ((Invoke-Js "document.getElementById('copy').textContent") -eq 'Copy text')

  '--- 4. Reset / New scan reopens the camera'
  Invoke-Tap '#reset'
  Start-Sleep -Milliseconds 300
  Check 'no question asked (latest text was copied)' (-not (Invoke-Js "document.getElementById('confirm').open"))
  [void](Wait-Js "!document.getElementById('scanner').hidden && document.getElementById('video').srcObject && document.getElementById('video').readyState >= 2" 10000)
  Check 'scanner shown with a live camera' $true
  Check 'previous text cleared' ((Invoke-Js "document.getElementById('out').value") -eq '')

  '--- 5. Unsaved edits: asks before discarding'
  [void](Wait-Js "document.body.dataset.captures === '2'" 30000)
  [void](Wait-Js $waitText 120000 250)
  [void](Invoke-Js "(() => { const o = document.getElementById('out'); o.focus(); o.setSelectionRange(o.value.length, o.value.length); return true; })()")
  [void](Send-Cdp 'Input.insertText' @{ text = ' extra note' })
  Invoke-Tap '#reset'
  Start-Sleep -Milliseconds 300
  Check 'asks "Discard your edits?"' (Invoke-Js "document.getElementById('confirm').open")
  Shot 'confirm'
  Invoke-Tap '#confirm button[value=keep]'
  Start-Sleep -Milliseconds 300
  Check '"Keep editing" keeps the text' ((Invoke-Js "!document.getElementById('confirm').open && document.getElementById('out').value.endsWith(' extra note')"))
  Invoke-Tap '#reset'; Start-Sleep -Milliseconds 300
  Invoke-Tap '#confirm button[value=discard]'
  [void](Wait-Js "!document.getElementById('scanner').hidden && document.getElementById('video').readyState >= 2" 10000)
  Check '"Discard and scan" reopens the camera' $true

  '--- 6. Flashlight on a camera without one'
  Check 'button says "No flashlight"' ((Invoke-Js "document.getElementById('torchLabel').textContent") -eq 'No flashlight')
  Invoke-Tap '#torch'; Start-Sleep -Milliseconds 200
  Check 'tapping it explains instead of failing' ((Invoke-Js "document.getElementById('prompt').textContent") -like '*flashlight*')

  '--- 7. Settings: appearance and About'
  Invoke-Tap '#auto'
  Invoke-Tap '#openSettings'; Start-Sleep -Milliseconds 300
  Check 'Match phone is the default' (Invoke-Js "document.querySelector('input[value=auto]').checked")
  Check 'About shows version from release metadata' ((Invoke-Js "document.getElementById('aboutVersion').textContent") -eq '1.0.0')
  $d = Invoke-Js "document.getElementById('aboutDate').textContent"
  Check 'About shows "Last updated" date of this release' ($d -match '2026' -and $d -match '4') $d
  Check 'About lists release notes' ((Invoke-Js "document.querySelectorAll('#aboutNotes li').length") -ge 1)
  $bg = "getComputedStyle(document.body).backgroundColor"
  $day = Invoke-Js $bg
  [void](Send-Cdp 'Emulation.setEmulatedMedia' @{ features = @(@{ name = 'prefers-color-scheme'; value = 'dark' }) })
  Start-Sleep -Milliseconds 200
  $auto = Invoke-Js $bg
  Check 'Match phone follows the phone switching to dark' ($auto -ne $day) "$day -> $auto"
  Invoke-Tap '#settings input[value=day]'; Start-Sleep -Milliseconds 200
  Check 'Day overrides a dark phone' ((Invoke-Js $bg) -eq $day)
  Invoke-Tap '#settings input[value=night]'; Start-Sleep -Milliseconds 200
  Shot 'settings-night'
  Check 'Night is applied and remembered' ((Invoke-Js $bg) -eq $auto -and (Invoke-Js "localStorage.getItem('appearance')") -eq 'night')
  [void](Send-Cdp 'Page.reload'); Start-Sleep -Seconds 2
  Check 'Night still applied after reopening' ((Invoke-Js "document.documentElement.dataset.theme") -eq 'night')
  [void](Invoke-Js "localStorage.setItem('appearance','auto'), 1")
  [void](Send-Cdp 'Emulation.setEmulatedMedia' @{ features = @(@{ name = 'prefers-color-scheme'; value = 'light' }) })

  '--- 8. Offline (web server switched off)'
  [void](Wait-Js "caches.open('textsnap-1.0.0').then(c => c.match('__ready__')).then(Boolean)" 60000 500)
  Check 'all files stored for offline use' $true
  Stop-Process -Id $srv.Id -Force; Start-Sleep -Milliseconds 500
  $down = try { Invoke-WebRequest "$origin/" -UseBasicParsing -TimeoutSec 3 | Out-Null; $false } catch { $true }
  Check 'web server is really off' $down
  $before = [int](Invoke-Js "Number(document.body.dataset.captures || 0)")
  [void](Send-Cdp 'Page.reload')
  [void](Wait-Js "document.getElementById('prompt').textContent && document.getElementById('prompt').textContent !== 'Starting the camera…'" 15000)
  Check 'app opens offline, straight to the scanner' (Invoke-Js "!document.getElementById('scanner').hidden")
  [void](Wait-Js "Number(document.body.dataset.captures || 0) >= 1" 30000)
  [void](Wait-Js $waitText 120000 250)
  $off = Invoke-Js "document.getElementById('out').value"
  Check 'scans and reads text offline' ([bool]$off) (Score $off)
  Invoke-Tap '#reset'; Start-Sleep -Milliseconds 300
  if (Invoke-Js "document.getElementById('confirm').open") { Invoke-Tap '#confirm button[value=discard]' }
  Invoke-Tap '#openSettings'; Start-Sleep -Milliseconds 500
  Check 'About works offline' ((Invoke-Js "document.getElementById('aboutVersion').textContent") -eq '1.0.0' -and (Invoke-Js "document.getElementById('aboutOffline').textContent") -eq 'Yes, ready')
  Shot 'about'

  '--- 9. Camera refused'
  # the test browser approves cameras automatically, so make it answer the way a refusal does
  [void](Send-Cdp 'Page.addScriptToEvaluateOnNewDocument' @{ source = "navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('Permission denied', 'NotAllowedError'));" })
  [void](Send-Cdp 'Page.reload')
  [void](Wait-Js "!document.getElementById('camProblem').hidden" 10000)
  Check 'explains how to turn camera access on' ((Invoke-Js "document.getElementById('camProblemTitle').textContent") -eq 'Camera access is off' -and (Invoke-Js "document.getElementById('camProblemBody').textContent") -match 'Settings')
  Shot 'camera-off'

  $errs = @(Get-CdpErrors)
  Check 'no script errors in the console' ($errs.Count -eq 0) ($errs -join ' | ')
} catch {
  "FAIL test stopped: $($_.Exception.Message)"; $fails++
  try { Shot 'failure' } catch {}
} finally {
  Stop-Process -Id $b.Id -Force -ErrorAction SilentlyContinue; Stop-Process -Id $srv.Id -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 500; Remove-Item $profile -Recurse -Force -ErrorAction SilentlyContinue
}
if ($fails) { "RESULT: $fails FAILED"; exit 1 } else { 'RESULT: ALL PASS' }
