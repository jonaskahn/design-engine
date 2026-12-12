# Install Design Engine with Windows PowerShell 5.1 or PowerShell 7+.
# irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1 | iex
[CmdletBinding()]
param(
    [string[]] $Agent,
    [switch] $Global,
    [switch] $Project,
    [string] $Target = (Get-Location).Path,
    [string] $Branch,
    [string] $Tag,
    [string] $Version,
    [switch] $Latest,
    [switch] $Yes,
    [switch] $ListAgents,
    [switch] $Help
)

Set-StrictMode -Version 2.0
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$userHome = [Environment]::GetFolderPath('UserProfile')
$xdg = if ($env:XDG_CONFIG_HOME) { $env:XDG_CONFIG_HOME } else { Join-Path $userHome '.config' }
$claude = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $userHome '.claude' }
$codex = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $userHome '.codex' }

# Keep ids and paths in sync with install.sh (vercel-labs/skills conventions).
$agents = @(
    @{ Id = 'claude-code'; Project = '.claude/skills'; Global = "$claude/skills"; Marker = $claude },
    @{ Id = 'codex'; Project = '.agents/skills'; Global = "$userHome/.agents/skills"; Marker = $codex },
    @{ Id = 'cursor'; Project = '.agents/skills'; Global = "$userHome/.cursor/skills"; Marker = "$userHome/.cursor" },
    @{ Id = 'opencode'; Project = '.agents/skills'; Global = "$xdg/opencode/skills"; Marker = "$xdg/opencode" },
    @{ Id = 'gemini-cli'; Project = '.agents/skills'; Global = "$userHome/.gemini/skills"; Marker = "$userHome/.gemini" },
    @{ Id = 'github-copilot'; Project = '.agents/skills'; Global = "$userHome/.copilot/skills"; Marker = "$userHome/.copilot" },
    @{ Id = 'windsurf'; Project = '.windsurf/skills'; Global = "$userHome/.codeium/windsurf/skills"; Marker = "$userHome/.codeium/windsurf" },
    @{ Id = 'universal'; Project = '.agents/skills'; Global = "$xdg/agents/skills"; Marker = '' }
)
if ($Help) {
    @'
Design Engine installer

Usage: ./install.ps1 [options]
  -Agent <ids>    Agent ids, comma-separated
  -Global        Install for all projects (default)
  -Project       Install for this project
  -Target <path> Project directory (default: current directory)
  -Branch <name> Download a branch instead of using the local checkout
  -Tag <name>    Download an exact tag
  -Version <v>   Download a release tag (2.6.0 becomes v2.6.0)
  -Latest        Download main
  -Yes           Use defaults without prompting
  -ListAgents    Show supported ids and paths
  -Help          Show this help

Without -Agent, select detected agents, or universal if none are detected.
Re-running updates only the design-engine skill in the selected locations.
'@ | Write-Host
    return
}
if ($ListAgents) {
    foreach ($item in $agents) { Write-Host "$($item.Id)`t$($item.Project)`t$($item.Global)" }
    return
}
if ($Global -and $Project) { throw 'Choose either -Global or -Project' }
$sources = @(@($Branch, $Tag, $Version) | Where-Object { $_ }).Count
if (($sources + [int]$Latest.IsPresent) -gt 1) { throw 'Choose one of -Branch, -Tag, -Version or -Latest' }
$ref = 'main'
$kind = 'heads'
if ($Branch) { $ref = $Branch }
if ($Tag) { $ref = $Tag; $kind = 'tags' }
if ($Version) { $ref = 'v' + ($Version -replace '^v', ''); $kind = 'tags' }
if ($ref -notmatch '^[A-Za-z0-9][A-Za-z0-9._/-]*$' -or $ref.Contains('..')) { throw "Invalid source ref: $ref" }
if (-not (Test-Path -LiteralPath $Target -PathType Container)) { throw "Project directory does not exist: $Target" }
$Target = (Resolve-Path -LiteralPath $Target).ProviderPath
$scope = if ($Project) { 'project' } else { 'global' }
$selected = @($Agent -split '[,\s]+' | Where-Object { $_ })
if ($selected.Count -eq 0) {
    $selected = @($agents | Where-Object {
        $_.Marker -and ((Test-Path -LiteralPath $_.Marker -PathType Container) -or
            ($_.Project -ne '.agents/skills' -and (Test-Path -LiteralPath (Join-Path $Target (Split-Path $_.Project -Parent)) -PathType Container)))
    } | ForEach-Object { $_.Id })
    if ($selected.Count -eq 0) { $selected = @('universal') }
}
Write-Host "`n  DESIGN ENGINE INSTALLER`n"
$interactive = $false
try { $interactive = -not $Yes -and -not [Console]::IsInputRedirected -and -not [Console]::IsOutputRedirected } catch { }
if ($interactive) {
    if (-not $Global -and -not $Project) {
        $answer = Read-Host 'Scope: [g]lobal or [p]roject? [g]'
        switch ($answer) {
            { $_ -in 'p', 'project' } { $scope = 'project' }
            { $_ -in '', 'g', 'global' } { }
            default { throw 'Invalid scope' }
        }
    }
    $answer = Read-Host "Agent ids [$($selected -join ',')] (comma-separated; -ListAgents shows paths)"
    if ($answer) { $selected = @($answer -split '[,\s]+' | Where-Object { $_ }) }
    $answer = Read-Host "Install for $($selected -join ', ') ($scope)? [Y/n]"
    if ($answer -notin '', 'y', 'yes') { Write-Host 'Canceled.'; return }
}
$destinations = @()
foreach ($id in $selected) {
    $item = $agents | Where-Object { $_.Id -eq $id } | Select-Object -First 1
    if (-not $item) { throw "Unknown agent: $id (see -ListAgents)" }
    $parent = if ($scope -eq 'global') { $item.Global } else { Join-Path $Target $item.Project }
    $destinations += [IO.Path]::GetFullPath((Join-Path $parent 'design-engine'))
}
$destinations = @($destinations | Select-Object -Unique)
$download = $null
$entries = @()
$committed = $false
function Remove-InstallEntry([string] $Path) {
    $item = Get-Item -LiteralPath $Path -Force -ErrorAction SilentlyContinue
    if (-not $item) { return }
    if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { Remove-Item -LiteralPath $Path -Force }
    else { Remove-Item -LiteralPath $Path -Recurse -Force }
}
try {
    $root = ''
    if ($sources -eq 0 -and -not $Latest -and $PSScriptRoot) {
        if (Test-Path -LiteralPath (Join-Path $PSScriptRoot 'skills/design-engine/SKILL.md')) { $root = $PSScriptRoot }
    }
    if (-not $root) {
        if (-not (Get-Command tar -ErrorAction SilentlyContinue)) { throw 'tar is required to unpack the download' }
        $download = Join-Path ([IO.Path]::GetTempPath()) ('design-engine-download-' + [guid]::NewGuid().ToString('N'))
        New-Item -ItemType Directory -Path $download | Out-Null
        $archive = Join-Path $download 'source.tar.gz'
        $root = Join-Path $download 'source'
        New-Item -ItemType Directory -Path $root | Out-Null
        Write-Host "Downloading jonaskahn/design-engine@$ref..."
        # Windows PowerShell 5.1 can otherwise negotiate obsolete TLS defaults.
        [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -UseBasicParsing -Uri "https://github.com/jonaskahn/design-engine/archive/refs/$kind/$ref.tar.gz" -OutFile $archive -TimeoutSec 120
        & tar -xzf $archive -C $root --strip-components=1
        if ($LASTEXITCODE -ne 0) { throw 'Could not unpack the source archive' }
    }
    $source = Join-Path $root 'skills/design-engine'
    if (-not (Test-Path -LiteralPath (Join-Path $source 'SKILL.md') -PathType Leaf)) { throw 'Source has no skills/design-engine/SKILL.md' }
    $source = (Resolve-Path -LiteralPath $source).ProviderPath
    # Stage on each destination volume, then retain old entries until all moves succeed.
    foreach ($dest in $destinations) {
        $parent = Split-Path $dest -Parent
        New-Item -ItemType Directory -Path $parent -Force | Out-Null
        $parent = (Resolve-Path -LiteralPath $parent).ProviderPath
        $dest = Join-Path $parent 'design-engine'
        if ($source -eq $dest -or $source.StartsWith($dest + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
            throw "Destination contains the source: $dest"
        }
        $stage = Join-Path $parent ('.design-engine-stage-' + [guid]::NewGuid().ToString('N'))
        New-Item -ItemType Directory -Path $stage | Out-Null
        $entry = @{ Destination = $dest; Stage = $stage; Backup = (Join-Path $stage 'previous'); Written = $false; Saved = $false }
        $entries += $entry
        Copy-Item -LiteralPath $source -Destination (Join-Path $stage 'skill') -Recurse -Force
    }
    foreach ($entry in $entries) {
        if (Get-Item -LiteralPath $entry.Destination -Force -ErrorAction SilentlyContinue) {
            Move-Item -LiteralPath $entry.Destination -Destination $entry.Backup
            $entry.Saved = $true
        }
        Move-Item -LiteralPath (Join-Path $entry.Stage 'skill') -Destination $entry.Destination
        $entry.Written = $true
        Write-Host "Installed: $($entry.Destination)"
    }
    $committed = $true
    Write-Host "`nDesign Engine is ready. Describe a UI to your agent to begin."
} finally {
    foreach ($entry in $entries) {
        if (-not $committed) {
            if ($entry.Written) { Remove-InstallEntry $entry.Destination }
            if ($entry.Saved) {
                # If restoration fails, leave the backup available for manual recovery.
                Move-Item -LiteralPath $entry.Backup -Destination $entry.Destination
            }
        }
        Remove-InstallEntry $entry.Stage
    }
    if ($download) { Remove-InstallEntry $download }
}
