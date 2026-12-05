r"""app v152: a charted starter with no history holds his slot whatever the game's context makes of his zeroed projection.

The props job published and went red on every run from 4 December 2026 on one audit warning: "DET: a QB1 with no history,
not ruled out: the starter shown is Joshua Dobbs (with lines), not Jared Goff with no lines". The audit's B3 plants a real
club's QB1 with no history (his games zeroed, as a rookie named the starter before his first game) and holds that he keeps
the slot with no lines, as rosterFor's own comment promises: "One the model has nothing to project for holds his slot on
the chart the same way, shown with no lines (nothingToProject), so the next man down is never shown as the starter in his
stead". But rosterFor's pool dropped every player whose projected usage is 0 unless someone above him on the chart is
ruled out, and a player with no history projects from the game's context alone (the model's linear terms on implied
points, spread and the opponent, clipped at 0). On the clubs the check stood on until then that came out above 0; on DET's
week-13 game it came out 0, so the history-less QB1 left the pool and his QB2 was shown as the starter: the case the rule
forbids, on the page, for any real rookie QB1 whose game's context reads so. Now a charted player with no history
(noHistory) stays in the pool at his chart rank, so he holds his slot with no lines (nothingToProject gives him none) and
the next man down stays behind him; a charted player with history and no projected usage is left out as before.
"""
import io

FILES = {'p2': 'part2.js'}
T = {k: io.open(f, encoding='utf-8').read() for k, f in FILES.items()}
assert 'v152' not in T['p2'], 'patch_qb1_slot.py has already been applied'


def sub1(k, old, new, what):
    assert T[k].count(old) == 1, f'{what}: expected the old text exactly once in {FILES[k]}, found {T[k].count(old)}'
    T[k] = T[k].replace(old, new)


sub1('p2', "const APP_BUILD='app v151 \\u00b7 2026-12-03';", "const APP_BUILD='app v152 \\u00b7 2026-12-05';", 'APP_BUILD')

sub1('p2', "    }).filter(x=>x.use>0||(x.rank!=null&&(outAt[x.pl.grp]||[]).some(r=>r<x.rank)));",
     "    /* (v152) a charted player with no history stays at his rank whatever his zeroed projection reads (the game's\n"
     "       context alone can clip it to 0), so he holds his slot with no lines and the next man down stays behind him */\n"
     "    }).filter(x=>x.use>0||(x.rank!=null&&(noHistory(x.pl)||(outAt[x.pl.grp]||[]).some(r=>r<x.rank))));",
     'the pool keeps a charted player with no history')

for k, f in FILES.items():
    io.open(f, 'w', encoding='utf-8').write(T[k])
print('patch_qb1_slot.py: app v152 applied')
