# Install Design Engine with Windows PowerShell 5.1 or PowerShell 7+.
# irm https://raw.githubusercontent.com/jonaskahn/design-engine/main/install.ps1 | iex
[CmdletBinding()]
param(
    [string[]] $Agent,
    [switch] $Global,
    [switch] $Project,
    [string] $Target = (Get-Location).Path,
    [ValidateSet('full', 'core')] [string] $Edition = 'full',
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
$script:Framed = $false
$script:Width = 76
$script:Accent = ''
$script:Reset = ''
$script:Esc = [string][char]27
$script:Terminal = $false
try { $script:Terminal = -not [Console]::IsOutputRedirected } catch { }
if ($script:Terminal -and -not $env:NO_COLOR -and $env:TERM -ne 'dumb') {
    $script:Accent = "$($script:Esc)[38;2;38;150;119m"
    $script:Reset = "$($script:Esc)[0m"
}
# Generate glyphs from code points so Windows PowerShell's decoding of irm
# does not corrupt the logo or box-drawing characters.
function Write-Border([int] $Left, [int] $Right) {
    Write-Host ($script:Accent + [char]$Left + (([string][char]0x2500) * $script:Width) + [char]$Right + $script:Reset)
}
function Write-Row([string] $Text = '', [string] $Tone = '') {
    if (-not $script:Framed) { Write-Host ($Tone + $Text + $script:Reset); return }
    $visible = $Text -replace "$($script:Esc)\[[0-9;]*m", ''
    if ($visible.Length -gt $script:Width) {
        $Text = $visible.Substring(0, $script:Width - 1) + [char]0x2026
        $visible = $Text
    }
    $bar = [string][char]0x2502
    Write-Host ($script:Accent + $bar + $script:Reset + $Tone + $Text + (' ' * ($script:Width - $visible.Length)) + $script:Reset + $script:Accent + $bar + $script:Reset)
}
function Write-Center([string] $Text, [int] $Canvas = 0) {
    if ($Canvas -eq 0) { $Canvas = $Text.Length }
    $padding = [Math]::Max(0, [int][Math]::Floor(($script:Width - $Canvas) / 2))
    Write-Row ((' ' * $padding) + $Text) $script:Accent
}
function Write-Section([string] $Text) {
    if ($script:Framed) { Write-Border 0x251C 0x2524 }
    Write-Row ''; Write-Row "  $Text"; Write-Row ''
}
function Close-Screen {
    if ($script:Framed) { Write-Border 0x2514 0x2518; $script:Framed = $false }
}
function Open-Screen {
    $columns = 80
    try { $columns = [Console]::WindowWidth } catch { }
    $script:Framed = $script:Terminal -and $columns -ge 78 -and $env:TERM -ne 'dumb'
    if ($script:Framed) { Write-Border 0x250C 0x2510 }
    Write-Row ''
    $logo = @(
        '########  ######64',
        '########  #########L',
        '########  ##########',
        '          4444444444',
        '######## R..........',
        '######## ..........T',
        '######## ........T'
    )
    $glyphs = @{ '#' = 0x2588; '6' = 0x2586; '4' = 0x2584; 'L' = 0x2599; 'R' = 0x259F; '.' = 0x2591; 'T' = 0x259B }
    foreach ($line in $logo) {
        foreach ($key in $glyphs.Keys) { $line = $line.Replace($key, [string][char]$glyphs[$key]) }
        Write-Center $line 20
    }
    Write-Row ''
    Write-Center 'D E S I G N  E N G I N E'
    Write-Center 'I N S T A L L E R'
    Write-Row ''; Write-Center "skills $([char]0x00B7) $ref"; Write-Row ''
}
function Select-InstallOption([string] $Prompt, [string[]] $Options) {
    $pick = 0
    Write-Row "  $([char]0x25B6) $Prompt"
    while ($true) {
        $line = '  '
        for ($i = 0; $i -lt $Options.Count; $i++) {
            if ($i -eq $pick) {
                if ($script:Accent) { $line += "$($script:Accent)$($script:Esc)[7m[ $($Options[$i]) ]$($script:Reset)  " }
                else { $line += "[ > $($Options[$i]) < ]  " }
            }
            else { $line += "[$($Options[$i])]  " }
        }
        Write-Row $line
        $key = [Console]::ReadKey($true)
        switch ([string]$key.Key) {
            'Enter' { return $pick }
            'LeftArrow' { $pick = ($pick + $Options.Count - 1) % $Options.Count }
            'UpArrow' { $pick = ($pick + $Options.Count - 1) % $Options.Count }
            'RightArrow' { $pick = ($pick + 1) % $Options.Count }
            'DownArrow' { $pick = ($pick + 1) % $Options.Count }
            'Q' { return -1 }
            'Escape' { return -1 }
            default {
                $digit = [string]$key.KeyChar
                if ($digit -match '^[1-9]$' -and [int]$digit -le $Options.Count) { $pick = [int]$digit - 1 }
            }
        }
        Write-Host "$($script:Esc)[1A`r$($script:Esc)[2K" -NoNewline
    }
}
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
  -Edition <name> full: core and extras (default); core: the core skill only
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
$editionSet = $PSBoundParameters.ContainsKey('Edition')
$selected = @($Agent -split '[,\s]+' | Where-Object { $_ })
if ($selected.Count -eq 0) {
    $selected = @($agents | Where-Object {
        $_.Marker -and ((Test-Path -LiteralPath $_.Marker -PathType Container) -or
            ($_.Project -ne '.agents/skills' -and (Test-Path -LiteralPath (Join-Path $Target (Split-Path $_.Project -Parent)) -PathType Container)))
    } | ForEach-Object { $_.Id })
    if ($selected.Count -eq 0) { $selected = @('universal') }
}
Open-Screen
$interactive = $false
try { $interactive = -not $Yes -and -not [Console]::IsInputRedirected -and -not [Console]::IsOutputRedirected } catch { }
if ($interactive) {
    Write-Section 'Make it yours'
    Write-Row "  Project: $Target"
    Write-Row "  Arrow keys or numbers to move $([char]0x00B7) Enter to pick $([char]0x00B7) q to cancel"
    if (-not $Global -and -not $Project) {
        $pick = Select-InstallOption 'Where should the skill go?' @('All projects', 'This project')
        if ($pick -lt 0) { Write-Row '  Setup canceled. Nothing was changed.'; Close-Screen; return }
        if ($pick -eq 1) { $scope = 'project' }
    }
    if (-not $editionSet) {
        $pick = Select-InstallOption 'Which edition?' @('Full: core and extras', 'Core only')
        if ($pick -lt 0) { Write-Row '  Setup canceled. Nothing was changed.'; Close-Screen; return }
        if ($pick -eq 1) { $Edition = 'core' }
    }
    Write-Row "  Selected agents: $($selected -join ', ')"
    $pick = Select-InstallOption 'Which agents?' @('Use selected', 'Enter ids')
    if ($pick -lt 0) { Write-Row '  Setup canceled. Nothing was changed.'; Close-Screen; return }
    if ($pick -eq 1) {
        foreach ($item in $agents) { Write-Row "    $($item.Id)" }
        $answer = Read-Host '  Agent ids (comma-separated)'
        if ($answer) { $selected = @($answer -split '[,\s]+' | Where-Object { $_ }) }
    }
    $pick = Select-InstallOption 'Ready to install?' @('Install', 'Cancel')
    if ($pick -ne 0) { Write-Row '  Setup canceled. Nothing was changed.'; Close-Screen; return }
} else {
    Write-Section 'Use your selected settings'
    Write-Row '  Running without prompts. Use -Help for setup options.'
}
Write-Row "  Agents: $($selected -join ', ')"
Write-Row "  Scope: $scope"
Write-Row "  Edition: $Edition"
Write-Section 'Install Design Engine'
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
# Ours: the file names itself design-engine and points at a design-engine SKILL.md,
# in the plugin form or rewritten. Anything else is the user's and is kept.
function Test-DesignEngineCommand([string] $Path) {
    if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) { return $false }
    $lines = @(Get-Content -LiteralPath $Path -TotalCount 30)
    if (-not ($lines -contains 'name: design-engine')) { return $false }
    foreach ($line in $lines) { if ($line -match '/design-engine/SKILL\.md') { return $true } }
    return $false
}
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
        Write-Row "  $([char]0x25B6) Downloading jonaskahn/design-engine@$ref"
        # Windows PowerShell 5.1 can otherwise negotiate obsolete TLS defaults.
        [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -UseBasicParsing -Uri "https://github.com/jonaskahn/design-engine/archive/refs/$kind/$ref.tar.gz" -OutFile $archive -TimeoutSec 120
        & tar -xzf $archive -C $root --strip-components=1
        if ($LASTEXITCODE -ne 0) { throw 'Could not unpack the source archive' }
        Write-Row "  $([char]0x2713) Downloaded and unpacked the source"
    } else {
        Write-Row "  Using the checkout at $root"
    }
    $source = Join-Path $root 'skills/design-engine'
    if (-not (Test-Path -LiteralPath (Join-Path $source 'SKILL.md') -PathType Leaf)) { throw 'Source has no skills/design-engine/SKILL.md' }
    $source = (Resolve-Path -LiteralPath $source).ProviderPath
    # extras/ sits beside skills/ in the source and inside the skill folder once installed.
    # Versions before 4.0.0 have no extras/: their skill folder already holds everything.
    $extrasSource = $null
    if ($Edition -eq 'full') {
        if (Test-Path -LiteralPath (Join-Path $root 'extras') -PathType Container) { $extrasSource = (Resolve-Path -LiteralPath (Join-Path $root 'extras')).ProviderPath }
        else { Write-Row '  No extras/ in the source; installing the skill folder as it is' }
    }
    # The command wrapper ships beside the skill. A checkout without it still installs;
    # the wrapper is a convenience, the skill folder is the product.
    $commandSource = Join-Path $root 'commands/design-engine.md'
    if (Test-Path -LiteralPath $commandSource -PathType Leaf) {
        Write-Row "  Command: /design-engine wrapper from $(Join-Path $root 'commands')"
    } else {
        $commandSource = $null
        Write-Row '  No commands/ in the source; installing the skill only'
    }
    $commandTargets = @()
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
        if ($extrasSource) { Copy-Item -LiteralPath $extrasSource -Destination (Join-Path (Join-Path $stage 'skill') 'extras') -Recurse -Force }
        # Commands sit beside the skills folder: `<config>/skills` gets `<config>/commands`,
        # where Claude Code finds slash commands. The wrapper is rewritten to the absolute
        # path of this destination's skill, so it is always a copy.
        if (-not $commandSource) { continue }
        $commandDir = Join-Path (Split-Path $parent -Parent) 'commands'
        $command = [IO.Path]::GetFullPath((Join-Path $commandDir 'design-engine.md'))
        if ($commandTargets -contains $command) { continue }
        $commandTargets += $command
        if ((Get-Item -LiteralPath $command -Force -ErrorAction SilentlyContinue) -and -not (Test-DesignEngineCommand $command)) {
            Write-Row "  Kept your own command: $command"
            continue
        }
        New-Item -ItemType Directory -Path $commandDir -Force | Out-Null
        $stage = Join-Path $commandDir ('.design-engine-stage-' + [guid]::NewGuid().ToString('N'))
        New-Item -ItemType Directory -Path $stage | Out-Null
        $entries += @{ Destination = $command; Stage = $stage; Backup = (Join-Path $stage 'previous'); Written = $false; Saved = $false }
        $base = ($parent -replace '\\', '/') + '/'
        $text = [IO.File]::ReadAllText($commandSource).Replace('${CLAUDE_PLUGIN_ROOT}/skills/', $base)
        [IO.File]::WriteAllText((Join-Path $stage 'skill'), $text)
    }
    foreach ($entry in $entries) {
        if (Get-Item -LiteralPath $entry.Destination -Force -ErrorAction SilentlyContinue) {
            Move-Item -LiteralPath $entry.Destination -Destination $entry.Backup
            $entry.Saved = $true
        }
        Move-Item -LiteralPath (Join-Path $entry.Stage 'skill') -Destination $entry.Destination
        $entry.Written = $true
        Write-Row "  $([char]0x2713) Installed: $($entry.Destination)"
    }
    $committed = $true
    Write-Section 'Ready'
    Write-Row "  $([char]0x2713) Installed 1 skill in $($destinations.Count) location(s) ($scope, $Edition)."
    Write-Row '  Describe a UI to your agent to begin.'
    Write-Row ''
} catch {
    Close-Screen
    Write-Host "  ! $($_.Exception.Message)"
    throw
} finally {
    Close-Screen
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
