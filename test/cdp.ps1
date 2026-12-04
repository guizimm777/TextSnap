# Minimal Chrome DevTools Protocol client for driving headless Microsoft Edge from Windows PowerShell 5.1.
# Dot-source it:  . .\test\cdp.ps1
$script:cdpId = 0
$script:cdpEvents = New-Object System.Collections.ArrayList

function Start-TestBrowser([string]$Profile, [int]$DebugPort = 9333, [string[]]$Extra = @()) {
  $edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
  if (-not (Test-Path $edge)) { $edge = "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe" }
  $args = @('--headless=new', "--remote-debugging-port=$DebugPort", "--user-data-dir=$Profile", '--no-first-run', '--no-default-browser-check',
    '--autoplay-policy=no-user-gesture-required', '--window-size=430,932', 'about:blank') + $Extra
  $p = Start-Process $edge -ArgumentList $args -PassThru
  for ($i = 0; $i -lt 50; $i++) {
    Start-Sleep -Milliseconds 200
    try { $t = (Invoke-RestMethod "http://localhost:$DebugPort/json/list") | Where-Object type -eq 'page' | Select-Object -First 1; if ($t) { break } } catch {}
  }
  if (-not $t) { throw 'browser did not start' }
  $script:ws = New-Object Net.WebSockets.ClientWebSocket
  $script:ws.Options.KeepAliveInterval = [TimeSpan]::FromSeconds(10)
  $script:ws.ConnectAsync([Uri]$t.webSocketDebuggerUrl, [Threading.CancellationToken]::None).Wait()
  $p
}

function Receive-Cdp {
  $buf = New-Object byte[] 1048576; $ms = New-Object IO.MemoryStream
  do {
    $seg = New-Object ArraySegment[byte] -ArgumentList (, $buf)
    $r = $script:ws.ReceiveAsync($seg, [Threading.CancellationToken]::None).Result
    $ms.Write($buf, 0, $r.Count)
  } while (-not $r.EndOfMessage)
  [Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json
}

function Send-Cdp([string]$Method, $Params = @{}) {
  $id = ++$script:cdpId
  $json = @{ id = $id; method = $Method; params = $Params } | ConvertTo-Json -Depth 20 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($json)
  $script:ws.SendAsync((New-Object ArraySegment[byte] -ArgumentList (, $bytes)), 'Text', $true, [Threading.CancellationToken]::None).Wait()
  while ($true) {
    $m = Receive-Cdp
    if ($m.id -eq $id) { if ($m.error) { throw "$Method failed: $($m.error.message)" }; return $m.result }
    if ($m.method) { [void]$script:cdpEvents.Add($m) }
  }
}

# Run JavaScript in the page and return its (JSON-able) value. Promises are awaited.
function Invoke-Js([string]$Expr) {
  $r = Send-Cdp 'Runtime.evaluate' @{ expression = $Expr; awaitPromise = $true; returnByValue = $true }
  if ($r.exceptionDetails) { throw "JS error: $($r.exceptionDetails.exception.description)" }
  $r.result.value
}

# Wait until a JavaScript expression is truthy; returns its value, or throws after the timeout.
function Wait-Js([string]$Expr, [int]$TimeoutMs = 20000, [int]$EveryMs = 100) {
  $sw = [Diagnostics.Stopwatch]::StartNew()
  while ($sw.ElapsedMilliseconds -lt $TimeoutMs) {
    try { $v = Invoke-Js $Expr; if ($v) { return $v } } catch {}
    Start-Sleep -Milliseconds $EveryMs
  }
  throw "timed out waiting for: $Expr"
}

# A real tap (mouse press and release) in the middle of the element, so the page sees a genuine user action.
function Invoke-Tap([string]$Selector) {
  $b = Invoke-Js "(() => { const e = document.querySelector('$Selector'); e.scrollIntoView({block:'center'}); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()"
  foreach ($t in 'mousePressed', 'mouseReleased') { [void](Send-Cdp 'Input.dispatchMouseEvent' @{ type = $t; x = $b[0]; y = $b[1]; button = 'left'; clickCount = 1 }) }
}

function Get-CdpErrors {
  $script:cdpEvents | Where-Object { $_.method -eq 'Runtime.exceptionThrown' -or ($_.method -eq 'Runtime.consoleAPICalled' -and $_.params.type -eq 'error') } |
    ForEach-Object { if ($_.params.exceptionDetails) { $_.params.exceptionDetails.exception.description } else { ($_.params.args | ForEach-Object { $_.value, $_.description } | Where-Object { $_ }) -join ' ' } }
}
