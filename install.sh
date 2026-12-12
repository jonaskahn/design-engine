#!/usr/bin/env bash
# Install Design Engine without Node, Python, or Git. Requires Bash and tar,
# plus curl or wget when downloading instead of using a local checkout.
set -euo pipefail

repo=jonaskahn/design-engine
ref=main
kind=heads
source_set=0
scope=global
scope_set=0
target=$PWD
yes=0
agents=()
destinations=()
stages=()
backups=()
written=()
download=''
committed=0
xdg=${XDG_CONFIG_HOME:-$HOME/.config}

# Keep ids and paths in sync with install.ps1 (vercel-labs/skills conventions).
ids=(claude-code codex cursor opencode gemini-cli github-copilot windsurf universal)
projects=(.claude/skills .agents/skills .agents/skills .agents/skills .agents/skills .agents/skills .windsurf/skills .agents/skills)
globals=("${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills" "$HOME/.agents/skills" "$HOME/.cursor/skills" "$xdg/opencode/skills" "$HOME/.gemini/skills" "$HOME/.copilot/skills" "$HOME/.codeium/windsurf/skills" "$xdg/agents/skills")
markers=("${CLAUDE_CONFIG_DIR:-$HOME/.claude}" "${CODEX_HOME:-$HOME/.codex}" "$HOME/.cursor" "$xdg/opencode" "$HOME/.gemini" "$HOME/.copilot" "$HOME/.codeium/windsurf" '')

fail() { printf 'Error: %s\n' "$*" >&2; exit 1; }
help() {
    cat <<'EOF'
Design Engine installer

Usage: bash install.sh [options]
  --agent <ids>     Comma-separated agent ids; may be repeated
  --global          Install for all projects (default)
  --project         Install for this project
  --target <path>   Project directory (default: current directory)
  --branch <name>   Download a branch instead of using the local checkout
  --tag <name>      Download an exact tag
  --version <v>     Download a release tag (2.6.0 becomes v2.6.0)
  --latest          Download main
  --yes, -y         Use defaults without prompting
  --list-agents     Show supported ids and paths
  --help, -h        Show this help

Without --agent, select detected agents, or universal if none are detected.
Re-running updates only the design-engine skill in the selected locations.
EOF
}
add_agents() {
    local value id known i
    value=${1//,/ }
    for id in $value; do
        known=0
        for i in "${!ids[@]}"; do
            if [[ $id == "${ids[$i]}" ]]; then known=1; fi
        done
        [[ $known == 1 ]] || fail "Unknown agent: $id (see --list-agents)"
        agents+=("$id")
    done
}
set_source() {
    [[ $source_set == 0 ]] || fail 'Choose one of --branch, --tag, --version or --latest'
    source_set=1
    kind=$1
    ref=$2
    [[ $ref =~ ^[A-Za-z0-9][A-Za-z0-9._/-]*$ && $ref != *..* ]] || fail "Invalid source ref: $ref"
}
while [[ $# -gt 0 ]]; do
    case $1 in
        --agent|--target|--branch|--tag|--version)
            [[ $# -ge 2 && -n $2 ]] || fail "Missing value for $1"
            case $1 in
                --agent) add_agents "$2" ;;
                --target) target=$2 ;;
                --branch) set_source heads "$2" ;;
                --tag) set_source tags "$2" ;;
                --version) set_source tags "v${2#v}" ;;
            esac
            shift 2 ;;
        --global|--project)
            next=${1#--}
            [[ $scope_set == 0 || $scope == "$next" ]] || fail 'Choose either --global or --project'
            scope=$next; scope_set=1; shift ;;
        --latest) set_source heads main; shift ;;
        --yes|-y) yes=1; shift ;;
        --list-agents)
            for i in "${!ids[@]}"; do printf '%s\t%s\t%s\n' "${ids[$i]}" "${projects[$i]}" "${globals[$i]}"; done
            exit 0 ;;
        --help|-h) help; exit 0 ;;
        *) fail "Unknown option: $1" ;;
    esac
done
[[ -d $target ]] || fail "Project directory does not exist: $target"
target=$(cd "$target" && pwd -P)

printf '\n  DESIGN ENGINE INSTALLER\n\n'
if [[ ${#agents[@]} == 0 ]]; then
    for i in "${!ids[@]}"; do
        if [[ -n ${markers[$i]} && ( -d ${markers[$i]} || -d $target/${projects[$i]%/skills} && ${projects[$i]} != .agents/skills ) ]]; then
            agents+=("${ids[$i]}")
        fi
    done
    if [[ ${#agents[@]} == 0 ]]; then agents=(universal); fi
fi
# Read from the terminal so curl | bash can still offer interactive setup.
if [[ $yes == 0 && -t 1 && -r /dev/tty ]]; then
    if [[ $scope_set == 0 ]]; then
        printf 'Scope: [g]lobal or [p]roject? [g] '
        read -r answer </dev/tty || fail 'Input closed'
        case $answer in p|project) scope=project ;; g|global|'') ;; *) fail 'Invalid scope' ;; esac
    fi
    printf 'Agent ids [%s] (comma-separated; --list-agents shows paths): ' "${agents[*]}"
    read -r answer </dev/tty || fail 'Input closed'
    if [[ -n $answer ]]; then agents=(); add_agents "$answer"; fi
    printf 'Install for %s (%s)? [Y/n] ' "${agents[*]}" "$scope"
    read -r answer </dev/tty || fail 'Input closed'
    case $answer in y|Y|yes|'') ;; *) printf 'Canceled.\n'; exit 0 ;; esac
fi

cleanup() {
    local status=$? i
    trap - EXIT
    if [[ $committed == 0 ]]; then
        for i in "${!destinations[@]}"; do
            if [[ ${written[$i]:-0} == 1 ]]; then rm -rf -- "${destinations[$i]}"; fi
            if [[ -n ${backups[$i]:-} && ( -e ${backups[$i]} || -L ${backups[$i]} ) ]]; then
                if ! mv -- "${backups[$i]}" "${destinations[$i]}"; then
                    printf 'Restore backup manually: %s\n' "${backups[$i]}" >&2
                    stages[$i]=''
                fi
            fi
        done
    else
        for i in "${!backups[@]}"; do
            if [[ -n ${backups[$i]} ]]; then rm -rf -- "${backups[$i]}"; fi
        done
    fi
    for i in "${!stages[@]}"; do
        if [[ -n ${stages[$i]} ]]; then rm -rf -- "${stages[$i]}"; fi
    done
    if [[ -n $download ]]; then rm -rf -- "$download"; fi
    exit "$status"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
root=''
if [[ $source_set == 0 && -n ${BASH_SOURCE[0]:-} && -f ${BASH_SOURCE[0]} ]]; then
    root=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)
    if [[ ! -f $root/skills/design-engine/SKILL.md ]]; then root=''; fi
fi
if [[ -z $root ]]; then
    download=$(mktemp -d "${TMPDIR:-/tmp}/design-engine-download.XXXXXXXX")
    url="https://github.com/$repo/archive/refs/$kind/$ref.tar.gz"
    printf 'Downloading %s@%s...\n' "$repo" "$ref"
    if command -v curl >/dev/null 2>&1; then
        curl --fail --location --silent --show-error --connect-timeout 15 --max-time 120 "$url" -o "$download/source.tar.gz"
    elif command -v wget >/dev/null 2>&1; then
        wget -q --timeout=120 "$url" -O "$download/source.tar.gz"
    else
        fail 'Install curl or wget to download the skill'
    fi
    mkdir "$download/source"
    tar -xzf "$download/source.tar.gz" -C "$download/source" --strip-components=1
    root=$download/source
fi
source_path=$root/skills/design-engine
[[ -f $source_path/SKILL.md ]] || fail 'Source has no skills/design-engine/SKILL.md'
source_path=$(cd "$source_path" && pwd -P)

# Stage every copy on its destination volume before changing any existing skill.
for id in "${agents[@]}"; do
    for i in "${!ids[@]}"; do
        [[ $id == "${ids[$i]}" ]] || continue
        if [[ $scope == global ]]; then parent=${globals[$i]}; else parent=$target/${projects[$i]}; fi
        mkdir -p -- "$parent"
        parent=$(cd "$parent" && pwd -P)
        dest=$parent/design-engine
        duplicate=0
        for existing in "${destinations[@]+${destinations[@]}}"; do
            if [[ $existing == "$dest" ]]; then duplicate=1; fi
        done
        [[ $duplicate == 0 ]] || continue
        [[ $source_path != "$dest" && $source_path != "$dest/"* ]] || fail "Destination contains the source: $dest"
        stage=$(mktemp -d "$parent/.design-engine-stage.XXXXXXXX")
        stages+=("$stage")
        cp -R "$source_path" "$stage/skill"
        destinations+=("$dest")
    done
done
for i in "${!destinations[@]}"; do
    dest=${destinations[$i]}
    backups[$i]=''
    if [[ -e $dest || -L $dest ]]; then
        backups[$i]=${stages[$i]}/previous
        mv -- "$dest" "${backups[$i]}"
    fi
    mv -- "${stages[$i]}/skill" "$dest"
    written[$i]=1
    printf 'Installed: %s\n' "$dest"
done
committed=1
printf '\nDesign Engine is ready. Describe a UI to your agent to begin.\n'
