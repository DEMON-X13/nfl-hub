r"""app v153: a released player is put on the club that released him, not left on the club his last stat line was for.

The props job was refused on every run from 29 December 2026 19:48 UTC on the audit's V7: "players on the wrong team: Jacob
De Jesus KC, roster SEA". He played week 10 for KC (his one stat line this season), was cut, spent weeks 12 to 16 on SEA's
practice squad and was released from it, so once the roster file moved to week 17 his last row was SEA's week-16 one.
applyRoster marks such a row (ACT or DEV, older than the latest week, for a club that has filed the latest) as a player on
no roster, and it did so before reading the row's club, so he stayed on KC, a club that had not had him for six weeks. He
was on nobody's page either way (playersFor leaves out anyone inactive), so nothing drawn was wrong, but V7, which holds
every player to the roster's club, refused the publish. Until then every released player's last stat line and last roster
row were the same club's. Now the club is read first, for a released player as for everyone else.
"""
import io

FILES = {'p2': 'part2.js', 'p3': 'part3.js'}
T = {k: io.open(f, encoding='utf-8').read() for k, f in FILES.items()}
assert 'v153' not in T['p2'], 'patch_released_team.py has already been applied'


def sub1(k, old, new, what):
    assert T[k].count(old) == 1, f'{what}: expected the old text exactly once in {FILES[k]}, found {T[k].count(old)}'
    T[k] = T[k].replace(old, new)


sub1('p2', "const APP_BUILD='app v152 \\u00b7 2026-12-05';", "const APP_BUILD='app v153 \\u00b7 2026-12-30';", 'APP_BUILD')

MOVE = "    const p=S.players[id]; if(p&&team&&p.team!==team){ p.team=team; moved++; }\n"
sub1('p3', MOVE, "", 'the club read after the released rule')
sub1('p3', "    if((st==='ACT'||st==='DEV')&&LW&&+wk<LW&&filed.has(team)){ RSTAT[id]='NONE';",
     "    /* (v153) the club first, a released player's too: his last roster row's, not his last stat line's */\n" + MOVE +
     "    if((st==='ACT'||st==='DEV')&&LW&&+wk<LW&&filed.has(team)){ RSTAT[id]='NONE';", 'the club read first')

for k, f in FILES.items():
    io.open(f, 'w', encoding='utf-8').write(T[k])
print('patch_released_team.py: app v153 applied')
