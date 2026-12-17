param([switch]$NoBrowser)
$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $MyInvocation.MyCommand.Path
$url = 'http://127.0.0.1:3127'

function Get-CodeScopeResponse {
  try {
    Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2
  } catch {
    $null
  }
}

try {
  if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
    throw 'Node.js and npm are required. Install Node.js 20.9 or newer first.'
  }
  if (-not (Test-Path -LiteralPath (Join-Path $project 'node_modules/next/package.json'))) {
    throw 'Dependencies are missing. Open a terminal in this folder and run npm install.'
  }

  $running = Get-CodeScopeResponse
  if ($running) {
    if (-not $running.Content.Contains('CodeScope')) {
      throw "Port 3127 is being used by another application. Close it before starting CodeScope."
    }
    $listener = Get-NetTCPConnection -LocalAddress '127.0.0.1' -LocalPort 3127 -State Listen -ErrorAction SilentlyContinue |
      Select-Object -First 1
    $server = if ($listener) { Get-CimInstance Win32_Process -Filter "ProcessId = $($listener.OwningProcess)" } else { $null }
    $build = Join-Path $project '.next/BUILD_ID'
    $isOwnProductionServer = $server -and $server.CommandLine.Contains($project) -and
      $server.CommandLine -match '\bnext\b.*\bstart\b'
    $buildIsNewer = $isOwnProductionServer -and (Test-Path -LiteralPath $build) -and
      ((Get-Item -LiteralPath $build).LastWriteTimeUtc -gt
        (Get-Process -Id $listener.OwningProcess).StartTime.ToUniversalTime())
    if ($buildIsNewer) {
      Stop-Process -Id $listener.OwningProcess
      Write-Host 'Restarting CodeScope after a newer build.'
    } else {
      if (-not $NoBrowser) { Start-Process $url }
      Write-Host "CodeScope is already running at $url"
      exit 0
    }
  }

  Push-Location $project
  try {
    & npm.cmd run build
    if ($LASTEXITCODE -ne 0) { throw 'The CodeScope build failed. See the error above.' }
  } finally {
    Pop-Location
  }

  Start-Process -FilePath 'npm.cmd' -ArgumentList @('start', '--', '--port', '3127') `
    -WorkingDirectory $project -WindowStyle Hidden | Out-Null

  for ($attempt = 0; $attempt -lt 30; $attempt++) {
    Start-Sleep -Seconds 1
    $response = Get-CodeScopeResponse
    if ($response) {
      if (-not $response.Content.Contains('CodeScope')) {
        throw "Port 3127 is being used by another application."
      }
      if (-not $NoBrowser) { Start-Process $url }
      Write-Host "CodeScope is ready at $url"
      exit 0
    }
  }
  throw 'CodeScope did not start within 30 seconds. Run npm start -- --port 3127 to see the server error.'
} catch {
  Write-Error $_.Exception.Message
  exit 1
}
