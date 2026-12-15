#!/usr/bin/env bash
# Barre d'état Claude Code : jetons du contexte actuel, jetons générés dans la session, coût.
# Claude Code envoie un JSON sur l'entrée standard ; on complète avec le journal de la session.
in=$(cat)
tr=$(jq -r '.transcript_path // empty' <<<"$in")

# Jetons du contexte : fournis par Claude Code s'il les donne, sinon le dernier appel du journal.
ctx=$(jq -r '.context_window.current_usage // empty
  | (.input_tokens + .cache_creation_input_tokens + .cache_read_input_tokens)' <<<"$in" 2>/dev/null)
size=$(jq -r '.context_window.context_window_size // empty' <<<"$in")
out=0
if [ -f "$tr" ]; then
  # Un même message peut apparaître plusieurs fois dans le journal : on garde un exemplaire par id.
  read -r last out < <(jq -rs '[.[] | select(.message.usage? and .isSidechain != true) | .message]
    | (unique_by(.id) | map(.usage.output_tokens) | add // 0) as $o
    | (last.usage // {}) as $u
    | "\(($u.input_tokens//0) + ($u.cache_creation_input_tokens//0) + ($u.cache_read_input_tokens//0)) \($o)"' "$tr")
  [ -z "$ctx" ] && ctx=$last
fi

k() { awk -v n="${1:-0}" 'BEGIN{ if (n>=1000) printf "%.1fk", n/1000; else printf "%d", n }'; }
line="Contexte $(k "$ctx")"
[ -n "$size" ] && line+=" / $(k "$size") ($(( ${ctx:-0} * 100 / size ))%)"
line+=" · générés $(k "$out")"
cost=$(jq -r '.cost.total_cost_usd // empty' <<<"$in")
[ -n "$cost" ] && line+=" · $(printf '%.2f' "$cost") \$"

# Badge Ponytail, si le plugin est installé sur cette machine.
p="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/ponytail-statusline.sh"
[ -f "$p" ] && badge=$(bash "$p") && [ -n "$badge" ] && line="$badge $line"
printf '%s' "$line"
