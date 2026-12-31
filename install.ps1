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
    [switch] $Uninstall,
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
$repo = 'jonaskahn/design-engine'
# For tests only: another address in place of GitHub, such as a server on this machine.
$base = if ($env:DESIGN_ENGINE_BASE_URL) { $env:DESIGN_ENGINE_BASE_URL } else { "https://github.com/$repo" }
try { $script:Terminal = -not [Console]::IsOutputRedirected } catch { }
if ($script:Terminal -and -not $env:NO_COLOR -and $env:TERM -ne 'dumb') {
    $script:Accent = "$($script:Esc)[38;2;38;150;119m"
    $script:Reset = "$($script:Esc)[0m"
}
# Generate glyphs from code points so Windows PowerShell's decoding of irm
# does not corrupt the logo or box-drawing characters.
$dot = [string][char]0x00B7
$check = [string][char]0x2713
$arrow = [string][char]0x2192
$play = [string][char]0x25B6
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
    Write-Row ''; Write-Center "skills $dot $label"; Write-Row ''
}
function Select-InstallOption([string] $Prompt, [string[]] $Options) {
    $pick = 0
    Write-Row "  $play $Prompt"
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
  -Version <v>   Download a release (2.6.0 becomes v2.6.0)
  -Tag <name>    Download an exact tag
  -Branch <name> Download a branch
  -Latest        Download main; it may be unfinished
  -Uninstall     Remove the files this installer wrote, and nothing else
  -Yes           Use defaults without prompting
  -ListAgents    Show supported ids and paths
  -Help          Show this help

Without -Version, -Tag, -Branch or -Latest, the newest finished release is
downloaded; a local checkout installs itself.
Without -Agent, select detected agents, or universal if none are detected.
Re-running updates only the design-engine skill in the selected locations. It keeps
the installed edition, and saves files you changed in design-engine-backup-<date>.
-Uninstall looks in every place above, or in those of -Agent; it saves changed files too.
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
$sourceSet = $sources -gt 0 -or $Latest
$editionSet = $PSBoundParameters.ContainsKey('Edition')
if ($Uninstall -and ($editionSet -or $sourceSet)) { throw 'Use -Uninstall without an edition or a version' }
$ref = ''
$kind = 'tags'
if ($Latest) { $ref = 'main'; $kind = 'heads' }
if ($Branch) { $ref = $Branch; $kind = 'heads' }
if ($Tag) { $ref = $Tag }
if ($Version) { $ref = 'v' + ($Version -replace '^v', '') }
if ($sourceSet -and ($ref -notmatch '^[A-Za-z0-9][A-Za-z0-9._/-]*$' -or $ref.Contains('..'))) { throw "Invalid source ref: $ref" }
if (-not (Test-Path -LiteralPath $Target -PathType Container)) { throw "Project directory does not exist: $Target" }
$Target = (Resolve-Path -LiteralPath $Target).ProviderPath
$scope = if ($Project) { 'project' } else { 'global' }

# What an installer put into a skill folder: version, edition and a checksum for each file.
# install.sh writes the same file, so either installer can update or remove what the other one installed.
$listName = '.install-list'
# Backup folders made in this run; a failed install removes them again.
$keeps = New-Object System.Collections.ArrayList
function Test-Link($Item) { return [bool]($Item.LinkType -and $Item.LinkType -ne 'HardLink') }
function Get-Sum([string] $Path) { return (Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash.ToLowerInvariant() }
# Every file in a folder, with its path from there. Never walks through a link: a link is one entry.
# Get-ChildItem -Recurse is no help, because Windows PowerShell follows links and PowerShell 7 does not.
function Get-FolderFiles([string] $Folder, [string] $Prefix = '') {
    foreach ($item in @(Get-ChildItem -LiteralPath $Folder -Force)) {
        $path = $Prefix + $item.Name
        $link = Test-Link $item
        if ($item.PSIsContainer -and -not $link) { Get-FolderFiles $item.FullName "$path/" }
        elseif ($path -ne $listName -and $item.Name -ne '.DS_Store') { @{ Path = $path; Full = $item.FullName; Link = $link } }
    }
}
# The list lies in a folder that anyone can edit. One line that this installer would not write, such as
# a path that leads out of the folder, and none of it is used. Windows drops a dot or a space at the end
# of a name, so ".. " would lead out too.
function Read-InstallList([string] $Folder) {
    $file = Join-Path $Folder $listName
    $item = Get-Item -LiteralPath $file -Force -ErrorAction SilentlyContinue
    if (-not $item -or $item.PSIsContainer -or (Test-Link $item)) { return $null }
    $found = @{ Version = ''; Edition = ''; Sums = @{}; Comparable = $true }
    foreach ($line in [IO.File]::ReadAllLines($file)) {
        if ($line -cmatch '^# version: ([0-9.]*)$') { $found.Version = $Matches[1]; continue }
        if ($line -cmatch '^# edition: (core|full)$') { $found.Edition = $Matches[1]; continue }
        if ($line.StartsWith('#')) { continue }
        if ($line -cnotmatch '^([0-9a-f]{64}|-)  ([^/\\:]+(?:/[^/\\:]+)*)$') { return $null }
        $sum = $Matches[1]
        $path = $Matches[2]
        if ($path -match '[. ](/|$)') { return $null }
        if ($sum -eq '-') { $found.Comparable = $false }
        $found.Sums[$path] = $sum
    }
    return $found
}
function Write-InstallList([string] $Folder, [string] $SkillVersion, [string] $SkillEdition) {
    $lines = @('# Written by the Design Engine installer, so that an update can keep your changes.', "# version: $SkillVersion", "# edition: $SkillEdition")
    $lines += @(Get-FolderFiles $Folder | ForEach-Object { (Get-Sum $_.Full) + '  ' + $_.Path })
    # No byte order mark and no CRLF, so that install.sh can read it.
    [IO.File]::WriteAllText((Join-Path $Folder $listName), ($lines -join "`n") + "`n")
}
function Get-SkillVersion([string] $Folder) {
    $file = Join-Path $Folder 'SKILL.md'
    if (-not (Test-Path -LiteralPath $file -PathType Leaf)) { return '' }
    foreach ($line in [IO.File]::ReadAllLines($file)) { if ($line -cmatch '^  version: "([0-9.]*)"') { return $Matches[1] } }
    return ''
}
# Empty where the skill is not installed. Without a list: extras/ means full, and so does a version
# before 4.0.0, which had only one edition.
function Get-InstalledEdition([string] $Folder) {
    if (-not (Test-Path -LiteralPath (Join-Path $Folder 'SKILL.md') -PathType Leaf)) { return '' }
    $list = Read-InstallList $Folder
    if ($list -and $list.Edition) { return $list.Edition }
    if (Test-Path -LiteralPath (Join-Path $Folder 'extras') -PathType Container) { return 'full' }
    if ((Get-SkillVersion $Folder) -notmatch '^([4-9]|[1-9][0-9]+)\.') { return 'full' }
    return 'core'
}
# SKILL.md comes with the description of core. The full edition has its own, in extras/, because the
# description is all an agent sees when it decides whether to use the skill.
function Set-FullDescription([string] $Folder) {
    $from = Join-Path $Folder 'extras/description.txt'
    if (-not (Test-Path -LiteralPath $from -PathType Leaf)) { return }
    $text = [string](@([IO.File]::ReadAllLines($from)) | Select-Object -First 1)
    if (-not $text) { return }
    $file = Join-Path $Folder 'SKILL.md'
    $lines = @([IO.File]::ReadAllText($file) -split "`n")
    for ($i = 0; $i -lt $lines.Count; $i++) {
        if ($lines[$i].StartsWith('description: ')) { $lines[$i] = "description: $text"; break }
    }
    # No byte order mark and no CRLF, as in the list, so that both installers write the same file.
    [IO.File]::WriteAllText($file, ($lines -join "`n"))
}
function Get-Destination([string] $Id) {
    $item = $agents | Where-Object { $_.Id -eq $Id } | Select-Object -First 1
    if (-not $item) { throw "Unknown agent: $Id (see -ListAgents)" }
    $parent = if ($scope -eq 'global') { $item.Global } else { Join-Path $Target $item.Project }
    return [IO.Path]::GetFullPath((Join-Path $parent 'design-engine'))
}
function Test-AnyInstalled {
    foreach ($id in $selected) { if (Get-InstalledEdition (Get-Destination $id)) { return $true } }
    return $false
}
# Copies files to a new backup folder beside the skill; a second one on the same day gets a number.
# Agents load every folder that has a SKILL.md, so a backup must not have one. Returns the folder's name.
function Save-Files([string] $Folder, [object[]] $Files) {
    $day = [DateTime]::Now.ToString('yyyy-MM-dd', [Globalization.CultureInfo]::InvariantCulture)
    $name = Join-Path (Split-Path $Folder -Parent) "design-engine-backup-$day"
    $keep = $name
    $n = 1
    while (Get-Item -LiteralPath $keep -Force -ErrorAction SilentlyContinue) { $n++; $keep = "$name-$n" }
    New-Item -ItemType Directory -Path $keep | Out-Null
    [void]$keeps.Add($keep)
    foreach ($file in $Files) {
        if ($file.Link) { Write-Row "  $dot A link was not saved: $($file.Path)"; continue }
        $to = Join-Path $keep $file.Path
        if ((Split-Path $to -Leaf) -eq 'SKILL.md') { $to += '.bak' }
        New-Item -ItemType Directory -Path (Split-Path $to -Parent) -Force | Out-Null
        Copy-Item -LiteralPath $file.Full -Destination $to
    }
    return (Split-Path $keep -Leaf)
}
function Write-Backup([string] $Name, [object[]] $Files) {
    Write-Row "  $dot Saved beside the skill, in ${Name}: $($Files.Count) file(s)"
    foreach ($file in @($Files | Select-Object -First 8)) { Write-Row "      $($file.Path)" }
    if ($Files.Count -gt 8) { Write-Row "      and $($Files.Count - 8) more" }
}
# Save what the user changed or added before the folder is replaced. When nobody can tell, save all of it.
# Behind a link nothing is lost: only the link goes.
function Save-Edits([string] $Folder) {
    $item = Get-Item -LiteralPath $Folder -Force -ErrorAction SilentlyContinue
    if (-not $item -or -not $item.PSIsContainer -or (Test-Link $item)) { return }
    $files = @(Get-FolderFiles $Folder)
    if ($files.Count -eq 0) { return }
    $list = Read-InstallList $Folder
    if (-not $list -or -not $list.Comparable) {
        $name = Save-Files $Folder $files
        Write-Row "  $dot No way to tell your changes from our files there."
        Write-Row "  $dot The old folder is saved whole, in $name"
        return
    }
    $mine = @($files | Where-Object { $_.Link -or -not $list.Sums.ContainsKey($_.Path) -or $list.Sums[$_.Path] -ne (Get-Sum $_.Full) })
    if ($mine.Count -eq 0) { return }
    $name = Save-Files $Folder $mine
    Write-Backup $name $mine
}
function Remove-EmptyFolder([string] $Folder) {
    foreach ($item in @(Get-ChildItem -LiteralPath $Folder -Force)) {
        if ($item.PSIsContainer -and -not (Test-Link $item)) { Remove-EmptyFolder $item.FullName }
    }
    if (@(Get-ChildItem -LiteralPath $Folder -Force).Count -eq 0) { Remove-Item -LiteralPath $Folder -Force }
}
# A file goes only when it is in the list and really lies in the folder, not behind a link.
# The list goes last, so a run that was cut off can be repeated.
function Remove-SkillFolder([string] $Folder) {
    $list = Read-InstallList $Folder
    $ours = @(Get-FolderFiles $Folder | Where-Object { -not $_.Link -and $list.Sums.ContainsKey($_.Path) })
    $changed = @($ours | Where-Object { -not $list.Comparable -or $list.Sums[$_.Path] -ne (Get-Sum $_.Full) })
    if ($changed.Count -gt 0) {
        $name = Save-Files $Folder $changed
        Write-Backup $name $changed
    }
    foreach ($file in $ours) { Remove-Item -LiteralPath $file.Full -Force }
    Remove-Item -LiteralPath (Join-Path $Folder $listName) -Force
    Remove-EmptyFolder $Folder
    if (Test-Path -LiteralPath $Folder) { Write-Row "  $check Removed our files; yours stay in: $Folder" }
    else { Write-Row "  $check Removed: $Folder" }
}
function Uninstall-Skill {
    Write-Section 'Uninstall Design Engine'
    $kept = $false
    $folders = @()
    foreach ($dest in @($selected | ForEach-Object { Get-Destination $_ } | Select-Object -Unique)) {
        $item = Get-Item -LiteralPath $dest -Force -ErrorAction SilentlyContinue
        if (-not $item) { continue }
        if (Test-Link $item) { $kept = $true; Write-Row "  $dot Kept, it is a link: $dest"; continue }
        if (-not (Test-Path -LiteralPath (Join-Path $dest 'SKILL.md')) -and -not (Test-Path -LiteralPath (Join-Path $dest $listName))) { continue }
        if (-not (Read-InstallList $dest)) { $kept = $true; Write-Row "  $dot Kept, no usable install list: $dest"; continue }
        $folders += $dest
    }
    if ($folders.Count -eq 0) {
        if ($kept) { throw 'Nothing was removed. Without its list, nobody can tell our files from yours: install once more, then uninstall, or delete the folder yourself.' }
        Write-Row "  Nothing to remove ($scope). Try -Project or -Global for the other places."
        return
    }
    Write-Row '  Will be removed:'
    foreach ($dest in $folders) { Write-Row "    $dest" }
    if (-not $Yes) {
        if (-not $interactive) { throw 'Nothing was removed. Add -Yes to remove without a question.' }
        $pick = Select-InstallOption 'Remove Design Engine from these folders?' @('Keep it', 'Remove')
        if ($pick -ne 1) { Write-Row '  Nothing was changed.'; return }
    }
    foreach ($dest in $folders) { Remove-SkillFolder $dest }
    if ($kept) { throw 'Some places were kept, see above.' }
}

$interactive = $false
try { $interactive = -not $Yes -and -not [Console]::IsInputRedirected -and -not [Console]::IsOutputRedirected } catch { }
$selected = @($Agent -split '[,\s]+' | Where-Object { $_ })
if ($Uninstall) {
    if ($selected.Count -eq 0) { $selected = @($agents | ForEach-Object { $_.Id }) }
    $label = 'uninstall'
    Open-Screen
    try { Uninstall-Skill }
    catch { Close-Screen; Write-Host "  ! $($_.Exception.Message)"; throw }
    finally { Close-Screen }
    return
}
if ($selected.Count -eq 0) {
    $selected = @($agents | Where-Object {
        $_.Marker -and ((Test-Path -LiteralPath $_.Marker -PathType Container) -or
            ($_.Project -ne '.agents/skills' -and (Test-Path -LiteralPath (Join-Path $Target (Split-Path $_.Project -Parent)) -PathType Container)))
    } | ForEach-Object { $_.Id })
    if ($selected.Count -eq 0) { $selected = @('universal') }
}
$root = ''
if (-not $sourceSet -and $PSScriptRoot) {
    if (Test-Path -LiteralPath (Join-Path $PSScriptRoot 'skills/design-engine/SKILL.md')) { $root = $PSScriptRoot }
}
$label = if ($root) { 'local checkout' } elseif ($ref) { $ref } else { 'newest release' }
Open-Screen
if ($interactive) {
    Write-Section 'Make it yours'
    Write-Row "  Project: $Target"
    Write-Row "  Arrow keys or numbers to move $dot Enter to pick $dot q to cancel"
    if (-not $Global -and -not $Project) {
        $pick = Select-InstallOption 'Where should the skill go?' @('All projects', 'This project')
        if ($pick -lt 0) { Write-Row '  Setup canceled. Nothing was changed.'; Close-Screen; return }
        if ($pick -eq 1) { $scope = 'project' }
    }
    Write-Row "  Selected agents: $($selected -join ', ')"
    $pick = Select-InstallOption 'Which agents?' @('Use selected', 'Enter ids')
    if ($pick -lt 0) { Write-Row '  Setup canceled. Nothing was changed.'; Close-Screen; return }
    if ($pick -eq 1) {
        foreach ($item in $agents) { Write-Row "    $($item.Id)" }
        $answer = Read-Host '  Agent ids (comma-separated)'
        if ($answer) { $selected = @($answer -split '[,\s]+' | Where-Object { $_ }) }
    }
    if (-not $editionSet) {
        $installed = Test-AnyInstalled
        $options = @('Full: core and extras', 'Core only')
        if ($installed) { $options = @('Keep the installed one') + $options }
        $pick = Select-InstallOption 'Which edition?' $options
        if ($pick -lt 0) { Write-Row '  Setup canceled. Nothing was changed.'; Close-Screen; return }
        if (-not $installed) { $pick++ }
        $editionSet = $pick -ne 0
        if ($pick -eq 2) { $Edition = 'core' }
    }
    $pick = Select-InstallOption 'Ready to install?' @('Install', 'Cancel')
    if ($pick -ne 0) { Write-Row '  Setup canceled. Nothing was changed.'; Close-Screen; return }
} else {
    Write-Section 'Use your selected settings'
    Write-Row "  $dot Running without prompts. Use -Help for setup options."
}
Write-Row "  $dot Agents: $($selected -join ', ')"
Write-Row "  $dot Scope: $scope"
if (-not $editionSet -and (Test-AnyInstalled)) { Write-Row "  $dot Edition: the installed one; full in a new place" }
else { Write-Row "  $dot Edition: $Edition" }
Write-Section 'Install Design Engine'
$destinations = @($selected | ForEach-Object { Get-Destination $_ } | Select-Object -Unique)
$download = $null
$entries = @()
$committed = $false
# The skill is its own slash command. Up to 4.0.2 the installer also wrote a command file with
# the same name beside each skills folder; two parts then answered to /design-engine. Ours: the
# file names itself design-engine and points at a design-engine SKILL.md. Anything else is the
# user's and is kept.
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
    if (Test-Link $item) { $item.Delete(); return }
    # Windows PowerShell can walk through a link while it deletes a folder, so the links go first.
    if ($item.PSIsContainer) {
        foreach ($file in @(Get-FolderFiles $Path | Where-Object { $_.Link })) { (Get-Item -LiteralPath $file.Full -Force).Delete() }
    }
    Remove-Item -LiteralPath $Path -Recurse -Force
}
# GitHub sends releases/latest on to the newest release that is neither a draft nor a pre-release.
# The address it ends at names the tag, so no API call is needed. Windows PowerShell keeps that
# address in ResponseUri, PowerShell 7 in the request message.
function Get-NewestRelease {
    $address = ''
    try {
        $answer = (Invoke-WebRequest -UseBasicParsing -Method Head -Uri "$base/releases/latest" -TimeoutSec 60).BaseResponse
        if ($answer.PSObject.Properties['ResponseUri']) { $address = [string]$answer.ResponseUri }
        else { $address = [string]$answer.RequestMessage.RequestUri }
    } catch { Write-Row "  $dot $($_.Exception.Message)" }
    $name = $address -replace '^.*/releases/tag/', ''
    if ($name -cnotmatch '^v[0-9]+\.[0-9]+\.[0-9]+$') { throw 'Could not find the newest release. Nothing was changed. Try again later, or name a release with -Version.' }
    return $name
}
# False when the address does not exist, so that only then another one is tried.
function Get-Archive([string] $Address) {
    try { Invoke-WebRequest -UseBasicParsing -Uri $Address -OutFile (Join-Path $download 'source.tar.gz') -TimeoutSec 120 }
    catch {
        $answer = if ($_.Exception.PSObject.Properties['Response']) { $_.Exception.Response } else { $null }
        if ($answer -and [int]$answer.StatusCode -eq 404) { return $false }
        Write-Row "  $dot $($_.Exception.Message)"
        throw "Could not download $ref. Nothing was changed."
    }
    return $true
}
# Short names, because the tar of Git for Windows reads "C:" as the name of another machine.
function Expand-Download([string] $Folder, [string[]] $Options = @()) {
    Push-Location -LiteralPath $download
    try { & tar -xzf source.tar.gz -C $Folder @Options }
    finally { Pop-Location }
    if ($LASTEXITCODE -ne 0) { throw 'Could not unpack the source archive' }
}
try {
    if (-not $root) {
        if (-not (Get-Command tar -ErrorAction SilentlyContinue)) { throw 'tar is required to unpack the download' }
        # Windows PowerShell 5.1 can otherwise negotiate obsolete TLS defaults.
        [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
        if (-not $sourceSet) {
            $ref = Get-NewestRelease
            Write-Row "  $dot Newest release: $ref"
        }
        $download = Join-Path ([IO.Path]::GetTempPath()) ('design-engine-download-' + [guid]::NewGuid().ToString('N'))
        New-Item -ItemType Directory -Path $download | Out-Null
        $root = Join-Path $download 'source'
        New-Item -ItemType Directory -Path $root | Out-Null
        Write-Row "  $play Downloading $repo@$ref"
        # A release has a small archive of each edition; core can be taken out of the full one. Releases before
        # 5.4.0 have none: then, as for a branch, the whole source is downloaded.
        $small = $false
        if ($kind -eq 'tags' -and $ref -cmatch '^v[0-9]+\.[0-9]+\.[0-9]+$') {
            $small = Get-Archive "$base/releases/download/$ref/design-engine-$Edition-$($ref.Substring(1)).tar.gz"
        }
        if ($small) {
            # Lay it out like the source, so that everything below knows one layout.
            $skills = Join-Path $root 'skills'
            New-Item -ItemType Directory -Path $skills | Out-Null
            Expand-Download 'source/skills'
            foreach ($part in 'extras', 'LICENSE') {
                $from = Join-Path $skills "design-engine/$part"
                if (Test-Path -LiteralPath $from) { Move-Item -LiteralPath $from -Destination (Join-Path $root $part) }
            }
        } else {
            if (-not (Get-Archive "$base/archive/refs/$kind/$ref.tar.gz")) { throw "Could not download $ref. Nothing was changed." }
            Expand-Download 'source' '--strip-components=1'
        }
        Write-Row "  $check Downloaded and unpacked the source"
    } else {
        Write-Row "  $dot Using the checkout at $root"
    }
    $source = Join-Path $root 'skills/design-engine'
    if (-not (Test-Path -LiteralPath (Join-Path $source 'SKILL.md') -PathType Leaf)) { throw 'Source has no skills/design-engine/SKILL.md' }
    $source = (Resolve-Path -LiteralPath $source).ProviderPath
    $newVersion = Get-SkillVersion $source
    # extras/ sits beside skills/ in the source and inside the skill folder once installed.
    # Versions before 4.0.0 have no extras/: their skill folder already holds everything.
    $extrasSource = $null
    if ($Edition -eq 'full' -or -not $editionSet) {
        if (Test-Path -LiteralPath (Join-Path $root 'extras') -PathType Container) { $extrasSource = (Resolve-Path -LiteralPath (Join-Path $root 'extras')).ProviderPath }
        else { Write-Row "  $dot No extras/ in the source; installing the skill folder as it is" }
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
        $wanted = $Edition
        if (-not $editionSet) {
            $wanted = Get-InstalledEdition $dest
            if (-not $wanted) { $wanted = 'full' }
        }
        $entry = @{ Destination = $dest; Stage = $stage; Backup = (Join-Path $stage 'previous'); Written = $false; Saved = $false; Edition = $wanted }
        $entries += $entry
        $copy = Join-Path $stage 'skill'
        Copy-Item -LiteralPath $source -Destination $copy -Recurse -Force
        if ($wanted -eq 'full' -and $extrasSource) {
            Copy-Item -LiteralPath $extrasSource -Destination (Join-Path $copy 'extras') -Recurse -Force
            Set-FullDescription $copy
        }
        $license = Join-Path $root 'LICENSE'
        if (Test-Path -LiteralPath $license -PathType Leaf) { Copy-Item -LiteralPath $license -Destination (Join-Path $copy 'LICENSE') }
        Write-InstallList $copy $newVersion $wanted
        Save-Edits $dest
        # An earlier version's command file goes, with a backup until every move succeeds.
        $commandDir = Join-Path (Split-Path $parent -Parent) 'commands'
        $command = [IO.Path]::GetFullPath((Join-Path $commandDir 'design-engine.md'))
        if ($commandTargets -contains $command) { continue }
        $commandTargets += $command
        if (-not (Get-Item -LiteralPath $command -Force -ErrorAction SilentlyContinue)) { continue }
        if (-not (Test-DesignEngineCommand $command)) {
            Write-Row "  $dot Kept your own command: $command"
            continue
        }
        $stage = Join-Path $commandDir ('.design-engine-stage-' + [guid]::NewGuid().ToString('N'))
        New-Item -ItemType Directory -Path $stage | Out-Null
        $entries += @{ Destination = $command; Stage = $stage; Backup = (Join-Path $stage 'previous'); Written = $false; Saved = $false; Retired = $true }
    }
    foreach ($entry in $entries) {
        $change = $newVersion
        $oldVersion = if ($entry.ContainsKey('Retired')) { '' } else { Get-SkillVersion $entry.Destination }
        if ($oldVersion -and $oldVersion -ne $newVersion) { $change = "$oldVersion $arrow $newVersion" }
        if (Get-Item -LiteralPath $entry.Destination -Force -ErrorAction SilentlyContinue) {
            Move-Item -LiteralPath $entry.Destination -Destination $entry.Backup
            $entry.Saved = $true
        }
        if ($entry.ContainsKey('Retired')) {
            Write-Row "  $check Removed the old command file: $($entry.Destination)"
            continue
        }
        Move-Item -LiteralPath (Join-Path $entry.Stage 'skill') -Destination $entry.Destination
        $entry.Written = $true
        Write-Row "  $check Installed $change ($($entry.Edition)): $($entry.Destination)"
    }
    $committed = $true
    Write-Section 'Ready'
    Write-Row "  $check Installed 1 skill in $($destinations.Count) location(s) ($scope)."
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
    if (-not $committed) { foreach ($keep in $keeps) { Remove-InstallEntry $keep } }
    if ($download) { Remove-InstallEntry $download }
    if (-not $committed) { Write-Row '  ! Installation failed; previous copies restored where possible.' }
}
