r"""app v151: where the season will not fit in the browser's storage, the visitor's own state is saved without it.

The Elo job's page smoke has failed on every run since 2 December 2026 (00:14 UTC) with "the prop model did not save its
state under its own key", and then thrown reading the saved state's `ui`. The smoke was right: the page's saved state,
S as save() writes it, had grown to 5,086,506 characters by week 13 (the season's frozen projections 2.59 million, its
actuals 1.67 million, the players 0.49 million), past the 5,000,000 a browser's local storage holds for an origin (jsdom's
limit; Chrome's and Safari's are about the same, and demon-x13.github.io's storage is shared by every hub of the owner's
besides). setItem threw QuotaExceededError, save() emptied the kept Refresh odds read and tried again, and that failed too:
so every visitor's builder, stake, typed price and Parlay Builder choices were saved nowhere, and lost on every reload.

Everything of the season in S is rebuilt from the payload: a load whose saved state is of another bake (every publish, 22
times a week) replays the season and keeps only what the visitor made ('parlay', 'saved', 'odds', 'stake', 'bookPrice',
'margin', 'gamesFetched', 'lastBackup' and the Parlay Builder's choices, ui.pb). So where the whole state does not fit,
save() now writes that slim state alone (slimSave), with the model's and the data's builds and no data stamp: the next load
reads it as a state of another bake, replays the season from the payload as it does after every publish, says nothing (the
same model and data builds rebuild silently), and keeps the visitor's own. A state that fits is saved whole, as before.

The kept Refresh odds read (props_press_v1, espnKeepDrop) gives way only where the slim state does not fit beside it: until
now save() emptied it as soon as the whole state would not fit, and the whole state then failed all the same, so with a
season this size every press's kept read was lost (the nflbets smoke's 40 failures on the kept read, once its save held).
"""
import io

FILES = {'p2': 'part2.js'}
T = {k: io.open(f, encoding='utf-8').read() for k, f in FILES.items()}
assert 'slimSave' not in T['p2'], 'patch_slim_save.py has already been applied'


def sub1(k, old, new, what):
    assert T[k].count(old) == 1, f'{what}: expected the old text exactly once in {FILES[k]}, found {T[k].count(old)}'
    T[k] = T[k].replace(old, new)


sub1('p2', "const APP_BUILD='app v150 \\u00b7 2026-11-24';", "const APP_BUILD='app v151 \\u00b7 2026-12-03';", 'APP_BUILD')

sub1('p2', """  if(r!=='saved'&&typeof espnKeepDrop==='function'&&espnKeepDrop()) r=await store.set(v);
  $('saveState').textContent""",
     """  if(r!=='saved'){ const sl=slimSave(v); r=await store.set(sl);
    if(r!=='saved'&&typeof espnKeepDrop==='function'&&espnKeepDrop()) r=await store.set(sl); }
  $('saveState').textContent""", 'save, the slim fallback')

sub1('p2', "function save(){ clearTimeout(saveTimer);",
     """/* (app v151) what a visitor made, alone: where the whole state does not fit in the browser's storage (5,086,506
   characters by week 13 of 2026, the season's projections and actuals most of it), this is saved in its place, with no
   data stamp, so the next load replays the season from the payload as after every publish and keeps these */
const SLIM_KEEP=['parlay','saved','odds','stake','bookPrice','margin','gamesFetched','lastBackup'];
function slimSave(v){ const o={build:v.build,dataBuild:v.dataBuild,slim:1,ui:{pb:v.ui&&v.ui.pb}};
  for(const k of SLIM_KEEP) if(v[k]!=null) o[k]=v[k];
  return o; }
function save(){ clearTimeout(saveTimer);""", 'slimSave')

for k, f in FILES.items():
    io.open(f, 'w', encoding='utf-8').write(T[k])
print('patch_slim_save.py: app v151 applied')
