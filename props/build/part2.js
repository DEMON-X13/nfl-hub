const TEAM_NAMES={ARI:"Cardinals",ATL:"Falcons",BAL:"Ravens",BUF:"Bills",CAR:"Panthers",CHI:"Bears",CIN:"Bengals",CLE:"Browns",DAL:"Cowboys",DEN:"Broncos",DET:"Lions",GB:"Packers",HOU:"Texans",IND:"Colts",JAX:"Jaguars",KC:"Chiefs",LA:"Rams",LAC:"Chargers",LV:"Raiders",MIA:"Dolphins",MIN:"Vikings",NE:"Patriots",NO:"Saints",NYG:"Giants",NYJ:"Jets",PHI:"Eagles",PIT:"Steelers",SEA:"Seahawks",SF:"49ers",TB:"Buccaneers",TEN:"Titans",WAS:"Commanders"};
const TEAM_COLORS={"ARI":["#97233F","#000000","#FFB612","#A5ACAF"],"ATL":["#A71930","#000000","#A5ACAF","#A30D2D"],"BAL":["#241773","#9E7C0C","#C60C30"],"BUF":["#00338D","#C60C30","#0C2E82","#D50A0A"],"CAR":["#0085CA","#000000","#BFC0BF"],"CHI":["#0B162A","#E64100"],"CIN":["#FB4F14","#000000","#D32F1E"],"CLE":["#FF3C00","#311D00","#A5ACAF","#D32F1E"],"DAL":["#002244","#B0B7BC","#ACC0C6","#A5ACAF"],"DEN":["#002244","#FB4F14","#00234C","#FF5200"],"DET":["#0076B6","#B0B7BC","#000000","#004E89"],"GB":["#203731","#FFB612","#1C2D25","#EEAD1E"],"HOU":["#03202F","#A71930","#00071C","#A30D2D"],"IND":["#002C5F","#A5ACAF","#013369","#9BA1A2"],"JAX":["#006778","#000000","#9F792C","#D7A22A"],"KC":["#E31837","#FFB612","#000000"],"LA":["#003594","#FFD100","#001532","#AF925D"],"LAC":["#007BC7","#FFC20E","#FFB612","#001532"],"LV":["#000000","#A5ACAF","#A6AEB0"],"MIA":["#008E97","#F58220","#005778"],"MIN":["#4F2683","#FFC62F","#E9BF9B","#000000"],"NE":["#002244","#C60C30","#B0B7BC","#001532"],"NO":["#D3BC8D","#000000","#9F8958"],"NYG":["#0B2265","#A71930","#A5ACAF","#012352"],"NYJ":["#125740","#000000","#FFFFFF"],"PHI":["#004C54","#A5ACAF","#ACC0C6","#000000"],"PIT":["#000000","#FFB612","#C60C30","#00539B"],"SEA":["#002244","#69BE28","#A5ACAF","#001532"],"SF":["#AA0000","#B3995D","#000000","#A5ACAF"],"TB":["#A71930","#322F2B","#000000","#FF7900"],"TEN":["#0C2340","#4B92DB","#C8102E"],"WAS":["#5A1414","#FFB612","#000000","#5B2B2F"]};
const TAG_OVERRIDE={GB:'#203731', WAS:'#5A1414', TEN:'#4B92DB'};
const SEASON=2026, KEY='props_2026_v1';
/* (app v146) the one collation every order of a parlay's legs, chance or price stands on is sorted by (pbOrder and
   parlayLegs on the name, the search's ids, the games' kickoffs): 'en', ICU's root order, the order the record gets in
   Node (en-US), whatever language the visitor's browser speaks. One collator, shared: localeCompare(b,'en') makes one
   on every call in Safari and Firefox */
const EN_COLL=new Intl.Collator('en'), enCmp=(a,b)=>EN_COLL.compare(a,b);
const MODEL_BUILD='2026.2 fit 2019-2025';
let DATA_BUILD='baseline';   /* set by boot() once the payload is in; see loadPayload */
/* what the saved season is checked against. DATA_BUILD is the model's own hash and moves
   only when rosters or depth charts do; this is the moment the payload was baked, so it
   moves on every run of the job and a published change always reaches every device. */
let DATA_STAMP='baseline';
const APP_BUILD='app v152 \u00b7 2026-12-05';
const GAMES_URL='https://raw.githubusercontent.com/nflverse/nfldata/master/data/games.csv';

/* market catalogue */
const MARKETS=[
 {k:'passing_yards',short:'pass yards',lbl:'Passing yards',grps:['QB'],dec:1,alias:['pass_yds','passing yards','pass yards','py']},
 {k:'passing_tds',short:'pass TDs',lbl:'Passing TDs',grps:['QB'],dec:2,alias:['pass_tds','passing tds','pass td']},
 {k:'attempts',short:'pass attempts',lbl:'Pass attempts',grps:['QB'],dec:1,alias:['pass_att','pass attempts','attempts']},
 {k:'completions',short:'completions',lbl:'Completions',grps:['QB'],dec:1,alias:['comp','completions','pass_comp']},
 {k:'passing_interceptions',short:'interceptions',lbl:'Interceptions',grps:['QB'],dec:2,alias:['int','ints','interceptions']},
 {k:'rushing_yards',short:'rush yards',lbl:'Rushing yards',grps:['QB','RB'],dec:1,alias:['rush_yds','rushing yards','rush yards']},
 {k:'carries',short:'carries',lbl:'Carries',grps:['QB','RB'],dec:1,alias:['rush_att','carries','rush attempts']},
 {k:'receptions',short:'catches',lbl:'Receptions',grps:['RB','WR','TE'],dec:1,alias:['rec','receptions','catches']},
 {k:'receiving_yards',short:'rec yards',lbl:'Receiving yards',grps:['RB','WR','TE'],dec:1,alias:['rec_yds','receiving yards','rec yards']},
 {k:'targets',short:'targets',lbl:'Targets',grps:['WR','TE'],dec:1,alias:['targets','tgt']},
 {k:'scrim_yards',short:'rush + rec yards',lbl:'Rush + rec yards',grps:['RB'],dec:1,alias:['scrim_yds','scrimmage yards','rush+rec']},
 {k:'any_td',short:'touchdown',lbl:'Anytime TD',grps:['QB','RB','WR','TE'],prob:true,alias:['anytime_td','atd','anytime touchdown','td']},
 {k:'fg_made',short:'field goals',lbl:'Field goals made',grps:['K'],dec:2,noedge:true,alias:['fg','fg_made','field goals']},
 {k:'fg_att',short:'FG attempts',lbl:'FG attempts',grps:['K'],dec:2,noedge:true,alias:['fg_att','fg attempts']},
 {k:'kick_pts',short:'kicking points',lbl:'Kicking points',grps:['K'],dec:1,noedge:true,alias:['kicking_points','kick_pts','kicker points']},
];
const MKT=Object.fromEntries(MARKETS.map(m=>[m.k,m]));
const VOLMAP={attempts:'t_pass_att',completions:'t_pass_att',passing_yards:'t_pass_yds',passing_tds:'t_tds',
 passing_interceptions:'t_pass_att',carries:'t_carries',rushing_yards:'t_rush_yds',receptions:'t_targets',
 targets:'t_targets',receiving_yards:'t_pass_yds',scrim_yards:'t_plays',any_td:'t_tds',
 fg_att:'t_fg_att',fg_made:'t_fg_att',kick_pts:'t_pat_att'};
const DEFMAP={attempts:'d_pass_att',completions:'d_pass_att',passing_yards:'d_pass_yds',passing_tds:'d_tds',
 passing_interceptions:'d_pass_att',carries:'d_carries',rushing_yards:'d_rush_yds',receptions:'d_pass_att',
 targets:'d_pass_att',receiving_yards:'d_pass_yds',scrim_yards:'d_rush_yds',any_td:'d_tds',
 fg_att:'d_pass_yds',fg_made:'d_pass_yds',kick_pts:'d_tds'};
const TCOLS=['t_pass_att','t_carries','t_plays','t_pass_yds','t_rush_yds','t_targets','t_tds','t_fg_att','t_pat_att'];
const DCOLS=['d_pass_yds','d_rush_yds','d_pass_att','d_carries','d_tds'];
/* projected but not offered as a bet: targets still drives usage ranking and receptions, and FG attempts a
   kicker's field goals made and kicking points; DraftKings posts neither (app v113: the owner's "i only want to
   show legs that draft kings does"; the markets DraftKings posts are the reader's ESPN_MAIN and ESPN_MILE) */
const NO_BET=new Set(['targets','fg_att']);
const GRP_STATS={QB:['attempts','completions','passing_yards','passing_tds','passing_interceptions','carries','rushing_yards','any_td'],
 RB:['carries','rushing_yards','receptions','targets','receiving_yards','scrim_yards','any_td'],
 WR:['targets','receptions','receiving_yards','any_td'],
 TE:['targets','receptions','receiving_yards','any_td'],
 K:['fg_att','fg_made','kick_pts']};
const A5=2/6, A3=2/4, A6=2/7, A8=2/9;   /* ewma alphas for spans 5,3,6,8 */

/* ---------- storage ---------- */
const store={
  async get(){ try{ if(window.storage){const r=await window.storage.get(KEY,false); return r?JSON.parse(r.value):null;} }catch(e){}
    try{ const v=localStorage.getItem(KEY); return v?JSON.parse(v):null; }catch(e){} return null; },
  async set(v){ const s=JSON.stringify(v);
    try{ if(window.storage){ await window.storage.set(KEY,s,false); return 'saved'; } }catch(e){}
    try{ localStorage.setItem(KEY,s); return 'saved'; }catch(e){} return 'memory only'; }
};
const $=id=>document.getElementById(id);
let S=null, saveTimer=null;
/* who can play, from the payload on every load and never saved with S: the roster's status for
   each player (ACT; DEV the practice squad; RES a reserve list; CUT released ...) and this week's
   injury report beyond the ruled out (Questionable, not practising, limited) */
let RSTAT={}, INJ={};
/* (app v107) a Refresh odds press puts DraftKings' game lines into S.sched in memory: espnSavable (part3.js)
   writes the published ones in their place, so nothing a press read is ever saved with S. (app v108) The
   read is kept under its own key (espnKeepWrite); where S cannot be saved for room, that key is emptied
   and S saved again, so a kept read never costs the visitor their own state */
/* (app v151) what a visitor made, alone: where the whole state does not fit in the browser's storage (5,086,506
   characters by week 13 of 2026, the season's projections and actuals most of it), this is saved in its place, with no
   data stamp, so the next load replays the season from the payload as after every publish and keeps these */
const SLIM_KEEP=['parlay','saved','odds','stake','bookPrice','margin','gamesFetched','lastBackup'];
function slimSave(v){ const o={build:v.build,dataBuild:v.dataBuild,slim:1,ui:{pb:v.ui&&v.ui.pb}};
  for(const k of SLIM_KEEP) if(v[k]!=null) o[k]=v[k];
  return o; }
function save(){ clearTimeout(saveTimer); saveTimer=setTimeout(async()=>{ const v=typeof espnSavable==='function'?espnSavable(S):S; let r=await store.set(v);
  if(r!=='saved'){ const sl=slimSave(v); r=await store.set(sl);
    if(r!=='saved'&&typeof espnKeepDrop==='function'&&espnKeepDrop()) r=await store.set(sl); }
  $('saveState').textContent = r==='saved'?'Autosaved':'Not saved: export a backup'; },300); }

/* ---------- ewma accumulator (matches pandas adjust=True) ----------
   seeded so a converged baseline behaves like a long prior history */
function seedEwm(val,a){ const d=1/a; return [val*d,d]; }
function pushEwm(acc,x,a){ acc[0]=x+(1-a)*acc[0]; acc[1]=1+(1-a)*acc[1]; }
const ewm=acc=>acc[1]>0?acc[0]/acc[1]:0;

/* ---------- fresh state built from the embedded 2025 baseline ---------- */
function freshState(){
  const st={build:MODEL_BUILD,dataBuild:DATA_BUILD,dataStamp:DATA_STAMP,players:{},teams:{},defs:{},defg:{},
    sched:JSON.parse(JSON.stringify(PAY.sched)),processed:{},processedGames:{},
    inactive:{},depth:{},odds:{},parlay:{},saved:[],actuals:{},projections:{},headlines:{},stake:20,bookPrice:null,margin:'typical',
    ui:{game:null,open:{},showAll:false}};
  for(const p of PAY.players){
    const o={id:p.id,n:p.n,pos:p.p,grp:p.g,team:p.t,gp:0,base_gp:p.gp,e5:{},e3:{},car:{},py:{}};
    for(const s of (GRP_STATS[p.g]||[])){
      /* a charted player with no history (gp and cn 0): the empty sums of a player whose first
         game has just been read, so his first game counts as a rookie's does */
      if(!p.gp&&!p.cn){ o.e5[s]=[0,0]; o.e3[s]=[0,0]; o.car[s]=[0,0]; o.py[s]=null; continue; }
      const v=p[s]||[0,0,0,0];
      o.e5[s]=seedEwm(v[0],A5); o.e3[s]=seedEwm(v[1],A3);
      const cn=Math.max(p.cn||p.gp||1,1);
      o.car[s]=[v[2]*cn,cn];
      o.py[s]=v[3];
    }
    st.players[p.id]=o;
  }
  for(const t in PAY.toff){ st.teams[t]={}; for(const c of TCOLS) st.teams[t][c]=seedEwm(PAY.toff[t][c],A6); }
  for(const t in PAY.tdef){ st.defs[t]={}; for(const c of DCOLS) st.defs[t][c]=seedEwm(PAY.tdef[t][c],A8); }
  for(const t in PAY.tdefg){ st.defg[t]={};
    for(const g in PAY.tdefg[t]){ st.defg[t][g]={};
      for(const s in PAY.tdefg[t][g]) st.defg[t][g][s]=seedEwm(PAY.tdefg[t][g][s],A8); } }
  return st;
}

/* ---------- league normalisers, recomputed from live state ---------- */
let NORM=null;
function buildNorm(){
  const n={toff:{},tdef:{},oag:{}};
  for(const c of TCOLS){ let s=0,k=0; for(const t in S.teams){s+=ewm(S.teams[t][c]);k++;} n.toff[c]=k?s/k:1; }
  for(const c of DCOLS){ let s=0,k=0; for(const t in S.defs){s+=ewm(S.defs[t][c]);k++;} n.tdef[c]=k?s/k:1; }
  for(const g in GRP_STATS){ n.oag[g]={};
    for(const st of GRP_STATS[g]){ let s=0,k=0;
      for(const t in S.defg){ if(S.defg[t][g]&&S.defg[t][g][st]){ s+=ewm(S.defg[t][g][st]); k++; } }
      n.oag[g][st]=k?s/k:(PAY.norm.oag[g]?PAY.norm.oag[g][st]:1); } }
  NORM=n;
}
const clip=(x,a,b)=>Math.max(a,Math.min(b,x));
function relz(v,m,lo,hi){ return clip((v-m)/(Math.abs(m)+1e-6),lo,hi); }

/* ---------- game context ---------- */
/* how many points a team is expected to score, from the rolling numbers the app
   already tracks. Used only when no betting line has been posted. */
function modelPoints(team,opp,isHome){
  const P=PAY.pts; if(!P) return PAY.norm.implied_mean;
  const off=S.teams[team], def=S.defs[opp];
  let v=P.coef[0];
  P.feats.forEach((f,i)=>{
    const cur=f[0]==='t'?(off?ewm(off[f.replace('te_','')]):null):(def?ewm(def[f.replace('de_','')]):null);
    v+=P.coef[i+1]*(((cur==null?P.means[f]:cur))-P.means[f]);
  });
  v+=P.coef[P.feats.length+1]*(isHome?1:0);
  return clip(v,3,45);
}
/* the team model from the other project: predicted winning margin, home side. A neutral site (the payload's neu,
   app v137) is read as the betting app's own equation reads it: grid_model.json's neutral coefficient is the app's
   MODEL.pure, minus the intercept, so the home field comes out exactly (PIT at NO at the Stade de France, -5.153, Alpha's
   own frozen margin); a payload baked before the flag reads every game as a home game, as before */
function modelMargin(g){
  const G=PAY.grid; if(!G) return 0;
  const h=G.teams[g.h], a=G.teams[g.a]; if(!h||!a) return 0;
  const net=(h.off_epa-h.d_off_epa)-(a.off_epa-a.d_off_epa);
  const f={elo_diff:h.elo-a.elo, rest:0, neutral:g&&g.neu===1?1:0, net_epa:net};
  let m=G.intercept;
  G.feats.forEach((k,i)=>{ m+=G.coef[i]*(f[k]||0); });
  return m;
}
function gameCtx(g,team){
  const isHome=team===g.h;
  const sp=(g.sp==null||!isFinite(g.sp))?null:g.sp;
  const tot=(g.tot==null||!isFinite(g.tot))?null:g.tot;
  let implied, src;
  if(sp!=null&&tot!=null){
    const teamSpread=isHome?-sp:sp;
    implied=tot/2-teamSpread/2; src='market';
  } else {
    /* no line posted: build the game from our own numbers instead of assuming average */
    const total=modelPoints(g.a,g.h,false)+modelPoints(g.h,g.a,true);
    const margin=modelMargin(g);
    implied=(total+(isHome?margin:-margin))/2; src='model';
  }
  implied=clip(implied,3,45);
  const teamSpread=(sp!=null)?(isHome?-sp:sp)
    :(isHome?-modelMargin(g):modelMargin(g));
  /* home is the listed home side even at a neutral site: the player model was fitted on nflverse's listed home team,
     which reads no location, and the margin above already takes a neutral site's home field out of a game with no line */
  return {home:isHome?1:0, sprd:clip(teamSpread/7,-3,3), implied, src,
    imp:clip((implied-PAY.norm.implied_mean)/(PAY.norm.implied_sd||1),-3,3)};
}

/* ---------- game bets: a team to win, a team to cover ----------
   Home margin ~ Normal(mu, MARGIN_SD). mu is our rating-based margin pulled halfway to the
   posted spread when there is one (the market knows things our ratings do not). 13.5 points
   is the long-run spread of NFL margins around the line. Both are assumptions, not fitted here. */
const MARGIN_SD=13.5;
function gbErf(x){ const t=1/(1+0.3275911*Math.abs(x)); const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x); return x<0?-y:y; }
function gbNorm(z){ return 0.5*(1+gbErf(z/Math.SQRT2)); }
function gameMu(g){ const m=modelMargin(g); return (g.sp!=null&&isFinite(g.sp))?(m+g.sp)/2:m; }
/* kind 'ml': chance the team wins. kind 'ats': chance it covers; line is the team's own
   spread as a book shows it (negative when favoured). null when no spread is posted. */
function gameBet(g,team,kind){
  const isHome=team===g.h; const mu=gameMu(g);
  if(kind==='ml'){ const pH=gbNorm(mu/MARGIN_SD); return {p:isHome?pH:1-pH,line:null,mu:isHome?mu:-mu}; }
  if(g.sp==null||!isFinite(g.sp)) return null;
  const pH=1-gbNorm((g.sp-mu)/MARGIN_SD);      /* home covers when its margin beats the spread */
  return {p:isHome?pH:1-pH,line:isHome?-g.sp:g.sp,mu:isHome?mu:-mu};
}
/* ---------- the game total: over or under the posted points ----------
   The chance is the market's own: mu is the posted total, and the over's chance is its over and
   under prices with the book's margin taken out (devigOver), an even 50% where either price is
   missing. Nothing of the model's goes into it. props/research/totals/ built four dedicated
   points formulas on 2012-2023 and tested each once, frozen, on 2024 to 2026: none beat the
   posted total, and the rule used before (the model's own points, modelPoints for each side,
   pulled halfway to the posted total) was measurably worse than it over those 635 games (MAE
   +0.13 points, 90% interval +0.04 to +0.23; Brier +0.0042, +0.0012 to +0.0073; its 3-point-edge
   picks 66-81, -20.3 units). The model's points (modelTotal) are shown beside the total on the
   Game bets card as the model's points, a display only, kept out of the chance, the edge and
   the suggestions. TOTAL_SD is how far final totals have landed from the posted total: 13.2
   points across the 4,175 regular-season games of 2010-2025 in nflverse's games.csv, measured
   once and never on the season in play. It prices a total on a number other than the posted
   one, Normal(posted total, 13.2), and nothing else. The book's price for a side is the over or
   under odds the payload carries beside the total (nflverse's, or DraftKings' with its own
   number); with none on file the leg is shown at an estimated -110. At the book's own chance
   a total has no edge, so a suggested parlay takes one only as the last fill, where the Value picks
   cannot make a level, and never marks it Value (pbPool's market legs, pbTier). */
const TOTAL_SD=13.2, TOTAL_EST=-110;
function modelTotal(g){ return modelPoints(g.a,g.h,false)+modelPoints(g.h,g.a,true); }
/* the market's chance of the over on the posted total: both prices with the margin out, else 50% */
function totalOver(g){ const o=totalBook(g,'over'), u=totalBook(g,'under'); return (o!=null&&u!=null)?devigOver(o,u):0.5; }
/* side 'over' or 'under': the chance that side lands on the posted total, or on k where k is
   another number (Normal about the posted total, TOTAL_SD). null with no total posted */
function totalBet(g,side,k){
  if(g.tot==null||!isFinite(g.tot)) return null;
  const line=(k==null||!isFinite(k))?g.tot:+k;
  const pO=line===g.tot?totalOver(g):1-gbNorm((line-g.tot)/TOTAL_SD);
  return {p:side==='under'?1-pO:pO,line,mu:g.tot};
}
function totalBook(g,side){ const v=side==='under'?g.tou:g.tov; return (v!=null&&isFinite(v)&&v!==0)?v:null; }
/* the leg itself, as the builder and the suggestions carry it: one key a game, so its over and
   its under can never both be on a parlay */
function totalLeg(g,side){
  const b=totalBet(g,side); if(!b) return null;
  const book=totalBook(g,side);
  return {key:legKey(g.id,'game','total'),gid:g.id,pid:'game',stat:'total',k:b.line,side,main:true,p:b.p,
    price:book!=null?book:TOTAL_EST,src:book!=null?'real':'est',mu:b.mu,
    name:`${TEAM_NAMES[g.a]||g.a} at ${TEAM_NAMES[g.h]||g.h}`,pos:'Game',grp:'TEAM',team:g.a,opp:g.h,week:g.w,
    label:`${side==='under'?'Under':'Over'} ${b.line} points`};
}
/* chance of k or more touchdowns from the any-time chance p, touchdowns treated as Poisson */
function tdPlus(p,k){ const lam=-Math.log(Math.max(1e-9,1-Math.min(p,1-1e-9))); let s=0,t=1; for(let i=0;i<k;i++){ s+=t; t*=lam/(i+1); } return Math.max(0,Math.min(1,1-Math.exp(-lam)*s)); }
/* a touchdown leg's wording. A quarterback's anytime touchdown is one he scores himself, on a run or
   a catch, as DraftKings settles it: a touchdown pass he throws does not count, so his leg says so */
function tdLabel(grp,k){
  const kk=k>=2?k:1;
  if(grp==='QB') return kk>=2?`Scores ${kk}+ rushing or receiving TDs (not TD passes)`:'Scores a rushing or receiving TD (not a TD pass)';
  return kk>=2?`Scores ${kk}+ touchdowns`:'Scores a touchdown';
}
function isGameLeg(l){ return l&&(l.stat==='ml'||l.stat==='ats'||l.stat==='total'); }
/* (app v127) a ladder bet: a player's over at a number that is not his main line (a rung k+, "250+ passing yards"), or
   two or more touchdowns. The site offers none since 21 October 2026 (the owner's call: "is it possible to not do
   ladders and just include Same Game Parlay eligible stuff"): no suggestion, game page or builder takes one, only main
   lines, the anytime touchdown and team bets. A leg on a stat the page does not price (none, or a game bet) is never
   one. The records still settle the ladders they hold (settleLeg) */
function isLadder(l){ const m=l&&!isGameLeg(l)&&MKT[l.stat]; return !!m&&(m.prob?(+l.k||1)>=2:!l.main); }
function settleGameLeg(l){
  const g=S.sched.find(x=>x.id===l.gid); if(!g||!hasScore(g)) return null;
  /* a game total: the final's points against the line, on the side bet */
  if(l.stat==='total'){ const t=g.hs+g.as, k=+l.k; if(t===k) return 'push'; return (l.side==='under'?t<k:t>k)?'win':'loss'; }
  const margin=l.team===g.h?g.hs-g.as:g.as-g.hs;
  const v=l.stat==='ml'?margin:margin+l.k;   /* l.k is the team's spread line */
  return v>0?'win':(v<0?'loss':'push');
}

/* ---------- feature vector, must match the training order ---------- */
function featVec(pl,stat,opp,ctx){
  const e5=ewm(pl.e5[stat]||[0,0]), e3=ewm(pl.e3[stat]||[0,0]);
  const prior=(PAY.prior[pl.grp]&&PAY.prior[pl.grp][stat]!=null)?PAY.prior[pl.grp][stat]:0;
  const KS=PAY.k||4;
  const c=pl.car[stat]||[0,0];
  const car=(c[0]+KS*prior)/((c[1]||0)+KS);
  const pyn=pl.base_gp||0, pym=(pl.py[stat]!=null)?pl.py[stat]:null;
  const py=((pym!=null?pym*pyn:0)+KS*prior)/(pyn+KS);
  const og=(S.defg[opp]&&S.defg[opp][pl.grp]&&S.defg[opp][pl.grp][stat])?ewm(S.defg[opp][pl.grp][stat]):NORM.oag[pl.grp][stat];
  const oaz=relz(og,NORM.oag[pl.grp][stat],-1,1);
  const vc=VOLMAP[stat], dc=DEFMAP[stat];
  const tv=S.teams[pl.team]?ewm(S.teams[pl.team][vc]):NORM.toff[vc];
  const tvol=relz(tv,NORM.toff[vc],-0.8,0.8);
  const dv=S.defs[opp]?ewm(S.defs[opp][dc]):NORM.tdef[dc];
  const ddef=relz(dv,NORM.tdef[dc],-0.6,0.6);
  const imp=ctx.imp, home=ctx.home, sprd=ctx.sprd, absp=Math.abs(sprd);
  return [1,e5,e3,car,py,oaz,tvol,ddef,imp,home,sprd,absp,e5*oaz,e5*imp,e5*tvol];
}
function dot(c,x){ let s=0; for(let i=0;i<c.length;i++) s+=c[i]*x[i]; return s; }

function project(pl,stat,opp,ctx){
  const m=PAY.model[pl.grp] && PAY.model[pl.grp][stat];
  if(!m) return null;
  const x=featVec(pl,stat,opp,ctx);
  if(m.type==='logit'){
    let p=1/(1+Math.exp(-dot(m.coef,x)));
    /* a player can't score more often than his touches allow: bound by expected
       touches at league td-per-touch rates, with headroom for goal-line roles */
    const R=PAY.tdrate&&PAY.tdrate[pl.grp];
    if(R){
      const MM=PAY.model[pl.grp];
      const mc=MM.carries?Math.max(dot(MM.carries.coef,featVec(pl,'carries',opp,ctx)),0):0;
      const mr=MM.receptions?Math.max(dot(MM.receptions.coef,featVec(pl,'receptions',opp,ctx)),0):0;
      const lam=mc*R.rush+mr*R.rec;
      p=Math.min(p,1-Math.exp(-lam*(PAY.tdmult||1.5)));
    }
    return {p};
  }
  return {mu:Math.max(dot(m.coef,x),0)};
}

/* ---------- projection to probability, via the stored outcome shape ---------- */
function cdfRatio(q,r){
  const QS=PAY.qs;
  if(r<=q[0]) return 0;
  if(r>=q[q.length-1]) return 1;
  let i=0; while(i<q.length-2 && q[i+1]<r) i++;
  const span=(q[i+1]-q[i])||1e-9;
  return QS[i]+((r-q[i])/span)*(QS[i+1]-QS[i]);
}
/* blend across tier boundaries so the chance moves smoothly as a projection changes,
   instead of jumping when mu crosses from one quartile's table to the next */
function cdfBlend(grp,stat,mu,r){
  const D=PAY.dist[grp]&&PAY.dist[grp][stat]; if(!D) return null;
  const E=D.edges; let t=0; for(const ed of E) if(mu>ed) t++;
  let F=cdfRatio(D.q[t],r);
  const BAND=0.18;
  for(let i=0;i<E.length;i++){ const ed=E[i]; const rel=(mu-ed)/ed;
    if(Math.abs(rel)<BAND){ const other=mu>ed?i:i+1; if(other===t||!D.q[other]) continue;
      const wt=0.5*(1-Math.abs(rel)/BAND);            /* 0.5 at the edge, 0 at the band's end */
      F=(1-wt)*F+wt*cdfRatio(D.q[other],r); } }
  return F;
}
function pOver(grp,stat,mu,line){
  const F=cdfBlend(grp,stat,mu,line/Math.max(mu,0.05)); if(F==null) return null;
  return clip(1-F,0.001,0.999);
}

/* ---------- build every playable line for one game ---------- */
function playersFor(team){
  return Object.values(S.players).filter(p=>p.team===team && !S.inactive[p.id]);
}

/* ---------- correlated parlays: gaussian copula over the shipped pair table ---------- */
/* a game total against the player lines of its own game: how a stat's miss (his line against his
   last five games, weighted) moved with the total's miss (the final's points against the posted
   total), as normal-score correlations over 2019-2024's regular season, starters only, from
   raw/feat.pkl and games.csv. Passing touchdowns and yards ride with the total; a kicker's field
   goals a little against it. Below 0.03 is left out as nothing. A quarterback's own touchdown (a run
   or a catch) was measured the same way in October 2026 (props/research/qb_td.py, which gives every
   entry here back to within 0.014). */
const TOTAL_RHO={'QB:attempts':0.10,'QB:completions':0.16,'QB:passing_yards':0.29,'QB:passing_tds':0.44,'QB:rushing_yards':0.05,'QB:any_td':0.09,
  'RB:rushing_yards':0.06,'RB:receiving_yards':0.06,'RB:scrim_yards':0.08,'RB:any_td':0.17,
  'WR:receptions':0.12,'WR:receiving_yards':0.16,'WR:any_td':0.17,
  'TE:receptions':0.07,'TE:receiving_yards':0.12,'TE:any_td':0.12,
  'K:fg_att':-0.07,'K:kick_pts':0.14};
function legRho(a,b){
  if(a.gid!==b.gid) return 0;
  /* the total moves with its game's passing and scoring lines (TOTAL_RHO, the side of each leg
     is the leg's own); with a win or cover bet on the same game hardly at all (0.05 for a cover
     and 0.01 for a win, measured on 2010-2025), so not at all here */
  if(a.stat==='total'||b.stat==='total'){
    if(a.stat==='total'&&b.stat==='total') return 0.95;
    const o=a.stat==='total'?b:a; return isGameLeg(o)?0:(TOTAL_RHO[o.grp+':'+o.stat]||0); }
  /* game legs: unrelated to player legs (not measured); two from the same game are strongly related */
  if(isGameLeg(a)||isGameLeg(b)){ if(!(isGameLeg(a)&&isGameLeg(b))) return 0; const same=a.team===b.team; return a.stat===b.stat?(same?0.95:-0.95):(same?0.75:-0.75); }
  const ka=a.grp+':'+a.stat, kb=b.grp+':'+b.stat;
  const rel=a.pid===b.pid?'self':(a.team===b.team?'team':'opp');
  const [k1,k2]=ka<kb?[ka,kb]:[kb,ka];
  return (PAY.corr&&PAY.corr[rel+'|'+k1+'|'+k2])||0;
}
function invNorm(p){ /* Acklam */
  const a=[-3.969683028665376e+01,2.209460984245205e+02,-2.759285104469687e+02,1.383577518672690e+02,-3.066479806614716e+01,2.506628277459239e+00];
  const b=[-5.447609879822406e+01,1.615858368580409e+02,-1.556989798598866e+02,6.680131188771972e+01,-1.328068155288572e+01];
  const c=[-7.784894002430293e-03,-3.223964580411365e-01,-2.400758277161838e+00,-2.549732539343734e+00,4.374664141464968e+00,2.938163982698783e+00];
  const d=[7.784695709041462e-03,3.224671290700398e-01,2.445134137142996e+00,3.754408661907416e+00];
  p=clip(p,1e-9,1-1e-9); const pl=0.02425;
  let q,r;
  if(p<pl){ q=Math.sqrt(-2*Math.log(p)); return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  if(p>1-pl){ q=Math.sqrt(-2*Math.log(1-p)); return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  q=p-0.5; r=q*q;
  return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
}
function cholesky(R){
  const n=R.length, L=Array.from({length:n},()=>new Array(n).fill(0));
  for(let i=0;i<n;i++) for(let j=0;j<=i;j++){
    let s=R[i][j]; for(let k=0;k<j;k++) s-=L[i][k]*L[j][k];
    if(i===j){ if(s<=1e-9) return null; L[i][i]=Math.sqrt(s); } else L[i][j]=s/L[j][j];
  }
  return L;
}
function mulberry(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed);
  t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
/* legs: [{p, side:'over'|'under', gid,pid,team,grp,stat}] */
function parlayProb(legs,sims=40000){
  const n=legs.length; if(!n) return {indep:0,corr:0,pairs:[]};
  const indep=legs.reduce((s,l)=>s*l.p,1);
  const R=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:legRho(legs[i],legs[j])));
  const pairs=[];
  for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) if(Math.abs(R[i][j])>=0.03) pairs.push({i,j,rho:R[i][j]});
  if(!pairs.length) return {indep,corr:indep,pairs};
  /* (app v146) legs of different games never move together (legRho 0), so the chance all land is the product over games of
     each game's own: each game's legs, in the order given, worked on their own (the exact product where none of that game's
     pairs moves, the seeded draw over that game's legs alone where one does), the games multiplied in the order they first
     appear. A parlay of one game is exactly as before (patch_free_legs_review.py) */
  const gids=[]; for(const l of legs) if(!gids.includes(l.gid)) gids.push(l.gid);
  if(gids.length>1){ let corr=1; for(const g of gids) corr*=parlayProb(legs.filter(l=>l.gid===g),sims).corr; return {indep,corr,pairs}; }
  /* (app v135) the trials' normals worked once and kept, and an answer worked once and kept, both on the function itself:
     every call draws from the one seeded stream, ceil(n/2) Box-Muller pairs a trial (trial s of n legs: pairs s*q to
     s*q+q-1), and the count is a pure function of the trials, each leg's chance and side and the correlations Cholesky
     reads, which are the memo's key; the same answer to the bit, in an eighth of the time (patch_fast_tabs.py) */
  const C=parlayProb.cache||(parlayProb.cache={z:null,have:0,rnd:null,memo:new Map()});
  const dir=legs.map(l=>l.side==='under'?-1:1);
  let key=sims+'|';
  for(let i=0;i<n;i++){ key+=legs[i].p+(dir[i]<0?'u':'o'); for(let j=0;j<i;j++) key+=','+R[i][j]; key+=';'; }
  const kept=C.memo.get(key);
  if(kept!==undefined) return {indep,corr:kept,pairs};
  let L=null, lam=0;
  while(!L&&lam<1){ const Rs=R.map((row,i)=>row.map((v,j)=>i===j?1:v*(1-lam))); L=cholesky(Rs); if(!L) lam+=0.1; }
  if(!L) return {indep,corr:indep,pairs};
  const thr=legs.map(l=>invNorm(1-l.p));   /* leg hits when dir*z > thr */
  const q=(n+1)>>1, need=sims*q;
  let hits=0;
  if(need<=1500000){
    if(C.have<need){
      const cap=Math.min(1500000,Math.max(need,2*C.have,3*sims)), z=new Float64Array(2*cap);
      if(C.z) z.set(C.z.subarray(0,2*C.have));
      const rnd=C.rnd||(C.rnd=mulberry(20260908));
      for(let k=C.have;k<cap;k++){ const u1=rnd()||1e-12,u2=rnd(); const m=Math.sqrt(-2*Math.log(u1));
        z[2*k]=m*Math.cos(2*Math.PI*u2); z[2*k+1]=m*Math.sin(2*Math.PI*u2); }
      C.z=z; C.have=cap;
    }
    const Z=C.z, F=new Float64Array(n*n), st=2*q;
    for(let i=0;i<n;i++) for(let k=0;k<=i;k++) F[i*n+k]=L[i][k];
    /* (app v138) 2 to 5 legs, every leg of a trial worked and a hit counted where all land, with no branch on each leg
       (a coin flip the processor guesses wrong half the time): each leg's z is the very sum it was (0, then each term
       added in turn, row i's terms in order, so the same double), and a leg lands exactly where dir*z<=thr is false
       (z is never NaN), so the same count to the bit, in about a third of the time. 6 legs or more as before (app v145: 9 or
       more) */
    if(n===2){ const d0=dir[0], d1=dir[1], t0=thr[0], t1=thr[1], a0=F[0], b0=F[2], b1=F[3];
      for(let s=0,b=0;s<sims;s++,b+=st){ const z0=Z[b], z1=Z[b+1];
        hits+=(d0*(0+a0*z0)>t0)&(d1*(0+b0*z0+b1*z1)>t1); } }
    else if(n===3){ const d0=dir[0], d1=dir[1], d2=dir[2], t0=thr[0], t1=thr[1], t2=thr[2], a0=F[0], b0=F[3], b1=F[4], c0=F[6], c1=F[7], c2=F[8];
      for(let s=0,b=0;s<sims;s++,b+=st){ const z0=Z[b], z1=Z[b+1], z2=Z[b+2];
        hits+=(d0*(0+a0*z0)>t0)&(d1*(0+b0*z0+b1*z1)>t1)&(d2*(0+c0*z0+c1*z1+c2*z2)>t2); } }
    else if(n===4){ const d0=dir[0], d1=dir[1], d2=dir[2], d3=dir[3], t0=thr[0], t1=thr[1], t2=thr[2], t3=thr[3], a0=F[0], b0=F[4], b1=F[5], c0=F[8], c1=F[9], c2=F[10], e0=F[12], e1=F[13], e2=F[14], e3=F[15];
      for(let s=0,b=0;s<sims;s++,b+=st){ const z0=Z[b], z1=Z[b+1], z2=Z[b+2], z3=Z[b+3];
        hits+=(d0*(0+a0*z0)>t0)&(d1*(0+b0*z0+b1*z1)>t1)&(d2*(0+c0*z0+c1*z1+c2*z2)>t2)&(d3*(0+e0*z0+e1*z1+e2*z2+e3*z3)>t3); } }
    else if(n===5){ const d0=dir[0], d1=dir[1], d2=dir[2], d3=dir[3], d4=dir[4], t0=thr[0], t1=thr[1], t2=thr[2], t3=thr[3], t4=thr[4], a0=F[0], b0=F[5], b1=F[6], c0=F[10], c1=F[11], c2=F[12], e0=F[15], e1=F[16], e2=F[17], e3=F[18], g0=F[20], g1=F[21], g2=F[22], g3=F[23], g4=F[24];
      for(let s=0,b=0;s<sims;s++,b+=st){ const z0=Z[b], z1=Z[b+1], z2=Z[b+2], z3=Z[b+3], z4=Z[b+4];
        hits+=(d0*(0+a0*z0)>t0)&(d1*(0+b0*z0+b1*z1)>t1)&(d2*(0+c0*z0+c1*z1+c2*z2)>t2)&(d3*(0+e0*z0+e1*z1+e2*z2+e3*z3)>t3)&(d4*(0+g0*z0+g1*z1+g2*z2+g3*z3+g4*z4)>t4); } }
    /* (app v145) 6, 7 and 8 legs the same way (a level of any size: a night Extreme of 6 legs or more, and a Day games mix
       holding a same-game group, is a draw over every leg): the same count to the bit; 9 legs or more as before */
    else if(n===6){ const d0=dir[0], d1=dir[1], d2=dir[2], d3=dir[3], d4=dir[4], d5=dir[5], t0=thr[0], t1=thr[1], t2=thr[2], t3=thr[3], t4=thr[4], t5=thr[5], r0_0=F[0], r1_0=F[6], r1_1=F[7], r2_0=F[12], r2_1=F[13], r2_2=F[14], r3_0=F[18], r3_1=F[19], r3_2=F[20], r3_3=F[21], r4_0=F[24], r4_1=F[25], r4_2=F[26], r4_3=F[27], r4_4=F[28], r5_0=F[30], r5_1=F[31], r5_2=F[32], r5_3=F[33], r5_4=F[34], r5_5=F[35];
      for(let s=0,b=0;s<sims;s++,b+=st){ const z0=Z[b], z1=Z[b+1], z2=Z[b+2], z3=Z[b+3], z4=Z[b+4], z5=Z[b+5];
        hits+=(d0*(0+r0_0*z0)>t0)&(d1*(0+r1_0*z0+r1_1*z1)>t1)&(d2*(0+r2_0*z0+r2_1*z1+r2_2*z2)>t2)&(d3*(0+r3_0*z0+r3_1*z1+r3_2*z2+r3_3*z3)>t3)&(d4*(0+r4_0*z0+r4_1*z1+r4_2*z2+r4_3*z3+r4_4*z4)>t4)&(d5*(0+r5_0*z0+r5_1*z1+r5_2*z2+r5_3*z3+r5_4*z4+r5_5*z5)>t5); } }
    else if(n===7){ const d0=dir[0], d1=dir[1], d2=dir[2], d3=dir[3], d4=dir[4], d5=dir[5], d6=dir[6], t0=thr[0], t1=thr[1], t2=thr[2], t3=thr[3], t4=thr[4], t5=thr[5], t6=thr[6], r0_0=F[0], r1_0=F[7], r1_1=F[8], r2_0=F[14], r2_1=F[15], r2_2=F[16], r3_0=F[21], r3_1=F[22], r3_2=F[23], r3_3=F[24], r4_0=F[28], r4_1=F[29], r4_2=F[30], r4_3=F[31], r4_4=F[32], r5_0=F[35], r5_1=F[36], r5_2=F[37], r5_3=F[38], r5_4=F[39], r5_5=F[40], r6_0=F[42], r6_1=F[43], r6_2=F[44], r6_3=F[45], r6_4=F[46], r6_5=F[47], r6_6=F[48];
      for(let s=0,b=0;s<sims;s++,b+=st){ const z0=Z[b], z1=Z[b+1], z2=Z[b+2], z3=Z[b+3], z4=Z[b+4], z5=Z[b+5], z6=Z[b+6];
        hits+=(d0*(0+r0_0*z0)>t0)&(d1*(0+r1_0*z0+r1_1*z1)>t1)&(d2*(0+r2_0*z0+r2_1*z1+r2_2*z2)>t2)&(d3*(0+r3_0*z0+r3_1*z1+r3_2*z2+r3_3*z3)>t3)&(d4*(0+r4_0*z0+r4_1*z1+r4_2*z2+r4_3*z3+r4_4*z4)>t4)&(d5*(0+r5_0*z0+r5_1*z1+r5_2*z2+r5_3*z3+r5_4*z4+r5_5*z5)>t5)&(d6*(0+r6_0*z0+r6_1*z1+r6_2*z2+r6_3*z3+r6_4*z4+r6_5*z5+r6_6*z6)>t6); } }
    else if(n===8){ const d0=dir[0], d1=dir[1], d2=dir[2], d3=dir[3], d4=dir[4], d5=dir[5], d6=dir[6], d7=dir[7], t0=thr[0], t1=thr[1], t2=thr[2], t3=thr[3], t4=thr[4], t5=thr[5], t6=thr[6], t7=thr[7], r0_0=F[0], r1_0=F[8], r1_1=F[9], r2_0=F[16], r2_1=F[17], r2_2=F[18], r3_0=F[24], r3_1=F[25], r3_2=F[26], r3_3=F[27], r4_0=F[32], r4_1=F[33], r4_2=F[34], r4_3=F[35], r4_4=F[36], r5_0=F[40], r5_1=F[41], r5_2=F[42], r5_3=F[43], r5_4=F[44], r5_5=F[45], r6_0=F[48], r6_1=F[49], r6_2=F[50], r6_3=F[51], r6_4=F[52], r6_5=F[53], r6_6=F[54], r7_0=F[56], r7_1=F[57], r7_2=F[58], r7_3=F[59], r7_4=F[60], r7_5=F[61], r7_6=F[62], r7_7=F[63];
      for(let s=0,b=0;s<sims;s++,b+=st){ const z0=Z[b], z1=Z[b+1], z2=Z[b+2], z3=Z[b+3], z4=Z[b+4], z5=Z[b+5], z6=Z[b+6], z7=Z[b+7];
        hits+=(d0*(0+r0_0*z0)>t0)&(d1*(0+r1_0*z0+r1_1*z1)>t1)&(d2*(0+r2_0*z0+r2_1*z1+r2_2*z2)>t2)&(d3*(0+r3_0*z0+r3_1*z1+r3_2*z2+r3_3*z3)>t3)&(d4*(0+r4_0*z0+r4_1*z1+r4_2*z2+r4_3*z3+r4_4*z4)>t4)&(d5*(0+r5_0*z0+r5_1*z1+r5_2*z2+r5_3*z3+r5_4*z4+r5_5*z5)>t5)&(d6*(0+r6_0*z0+r6_1*z1+r6_2*z2+r6_3*z3+r6_4*z4+r6_5*z5+r6_6*z6)>t6)&(d7*(0+r7_0*z0+r7_1*z1+r7_2*z2+r7_3*z3+r7_4*z4+r7_5*z5+r7_6*z6+r7_7*z7)>t7); } }
    else for(let s=0,b=0;s<sims;s++,b+=st){ let ok=true;
      for(let i=0,o=0;i<n&&ok;i++,o+=n){ let z=0; for(let k=0;k<=i;k++) z+=F[o+k]*Z[b+k]; if(dir[i]*z<=thr[i]) ok=false; }
      if(ok) hits++; }
  } else {
    const rnd=mulberry(20260908), g=new Array(n);
    for(let s=0;s<sims;s++){
      for(let i=0;i<n;i+=2){ const u1=rnd()||1e-12,u2=rnd(); const m=Math.sqrt(-2*Math.log(u1));
        g[i]=m*Math.cos(2*Math.PI*u2); if(i+1<n) g[i+1]=m*Math.sin(2*Math.PI*u2); }
      let ok=true;
      for(let i=0;i<n&&ok;i++){ let z=0; for(let k=0;k<=i;k++) z+=L[i][k]*g[k]; if(dir[i]*z<=thr[i]) ok=false; }
      if(ok) hits++;
    }
  }
  const corr=hits/sims;
  if(C.memo.size>=50000) C.memo.clear();
  C.memo.set(key,corr);
  return {indep,corr,pairs};
}

/* ---------- threshold ladders: "10+, 20+, 30+" style ---------- */
const LADDER={
  attempts:[15,20,25,30,35,40],
  completions:[10,15,20,25,30],
  passing_yards:[150,200,225,250,275,300,325,350],
  passing_tds:[1,2,3,4],
  passing_interceptions:[1,2],
  carries:{QB:[3,5,8,10,12],RB:[5,10,12,15,18,20,25]},
  rushing_yards:{QB:[10,20,30,40,50],RB:[25,40,50,60,75,90,100,125]},
  receptions:[2,3,4,5,6,7,8,10],
  targets:[2,4,6,8,10,12],
  receiving_yards:[20,25,40,50,60,75,90,100,125],
  scrim_yards:[40,50,75,90,100,125,150],
  fg_made:[1,2,3],
  fg_att:[1,2,3,4],
  kick_pts:[4,6,8,10,12]
};
function ladderFor(stat,grp){
  const L=LADDER[stat]; if(!L) return null;
  return Array.isArray(L)?L:(L[grp]||null);
}
function confTier(p){
  if(p>=0.70) return ['high','High'];
  if(p>=0.45) return ['med','Med'];
  return ['low','Low'];
}
/* rungs worth showing: drop the near-certain and near-impossible, keep a readable window */
function rungs(grp,stat,mu){
  const L=ladderFor(stat,grp); if(!L) return [];
  const all=L.map(k=>({k,p:pOver(grp,stat,mu,k-0.5)})).filter(x=>x.p!=null);
  let keep=all.filter(x=>x.p>0.04&&x.p<0.97);
  if(keep.length<3){
    const sorted=all.slice().sort((a,b)=>Math.abs(a.p-0.5)-Math.abs(b.p-0.5));
    keep=sorted.slice(0,Math.min(3,all.length)).sort((a,b)=>a.k-b.k);
  }
  return keep.slice(0,7);
}
/* how much this player is actually used, for ranking the depth chart */
function usage(pl,opp,ctx){
  const v=s=>{ const r=project(pl,s,opp,ctx); return r&&r.mu!=null?r.mu:0; };
  if(pl.grp==='QB') return v('attempts');
  if(pl.grp==='RB') return v('carries')+v('receptions');
  if(pl.grp==='K')  return v('fg_att');
  return v('targets');
}
const DEPTH={QB:1,RB:3,WR:4,TE:2,K:1};
const USE_FLOOR={QB:8,RB:2.5,WR:1.5,TE:1.2,K:0.5};
function depthOf(pl){
  const d=(S.depth&&S.depth[pl.id])||(PAY.depth&&PAY.depth[pl.id]);
  if(!d) return null;
  return {team:d[0],pos:d[1],rank:d[2]};
}
function depthLabel(pl){ const d=depthOf(pl); return d&&d.pos===pl.grp?d.pos+d.rank:null; }
/* why a charted player is not on the page. Every reason a player is out starts "ruled out", so a
   reader is never told an injured starter merely lacks games */
const SEASON_WHY={RES:'on a reserve list',CUT:'released',RET:'retired',EXE:'exempt list',TRD:'traded',TRT:'traded',NONE:'on no roster'};
function inactiveWhy(r){
  if(!r||typeof r!=='object') return 'ruled out';
  if(r.week==='season') return 'ruled out ('+(SEASON_WHY[r.status]||'not on the active roster')+')';
  const inj=r.inj?', '+String(r.inj).toLowerCase():'';
  if(r.status==='Out') return 'ruled out'+inj;
  if(r.status==='Doubtful') return 'ruled out (doubtful'+inj+')';
  if(r.status==='Pending') return 'ruled out until his status is filed ('+(r.was||'out')+' last game, '+(r.why||'no word yet')+')';
  return 'ruled out ('+String(r.status||'').toLowerCase()+inj+')';
}
/* a practice-squad player plays only when he is elevated: he is a starter when his team's chart
   has him or he played in one of the two weeks before this game, and a backup otherwise */
function devOk(x,w){
  if(RSTAT[x.pl.id]!=='DEV'||x.rank!=null) return true;
  return [w-1,w-2].some(k=>!!actualFor(k,x.pl.id));
}
/* the players who will actually be on the field enough to matter.
   the depth chart decides the order when we have it, usage when we don't. */
function rosterFor(g,showAll){
  const byTeam={};
  const D=(S.depth&&Object.keys(S.depth).length)?S.depth:PAY.depth;
  for(const [team,opp] of [[g.a,g.h],[g.h,g.a]]){
    const ctx=gameCtx(g,team);
    /* where this team's ruled-out players stand on the chart */
    const outAt={}; for(const id in (D||{})){ const d=D[id]; if(d[0]===team&&S.inactive[id]) (outAt[d[1]]??=[]).push(d[2]); }
    /* a player projected to no use is left out, unless the chart moves him up: he then starts with
       no lines (nothingToProject) rather than leave the slot to nobody */
    const list=playersFor(team).map(pl=>{
      const d=depthOf(pl);
      return {pl,team,opp,ctx,use:usage(pl,opp,ctx),gp:pl.gp+pl.base_gp,
        rank:(d&&d.team===team&&d.pos===pl.grp)?d.rank:null};
    /* (v152) a charted player with no history stays at his rank whatever his zeroed projection reads (the game's
       context alone can clip it to 0), so he holds his slot with no lines and the next man down stays behind him */
    }).filter(x=>x.use>0||(x.rank!=null&&(noHistory(x.pl)||(outAt[x.pl.grp]||[]).some(r=>r<x.rank))));
    const out=[];
    for(const grp of ['QB','RB','WR','TE','K']){
      const pool=list.filter(x=>x.pl.grp===grp).sort((a,b)=>{
        if(a.rank!=null&&b.rank!=null) return a.rank-b.rank;
        if(a.rank!=null) return -1;
        if(b.rank!=null) return 1;
        return b.use-a.use;
      });
      /* a ruled-out starter is gone from the pool already, so the chart's ranks are re-counted
         over who is left: the next man up takes the slot rather than an unranked player with
         enough projected usage to walk in on his own */
      let place=0; for(const x of pool) x.eff=x.rank!=null?++place:null;
      /* a charted player moved up because someone above him is ruled out starts now, however few
         games he has: the page shows him, marked thin history, rather than nobody at all. One the
         model has nothing to project for holds his slot on the chart the same way, shown with no
         lines (nothingToProject), so the next man down is never shown as the starter in his stead; and
         so does one with a game or two: counted in the chart's order, he would otherwise be cut with
         his backup behind him (a QB1 with one game left the club no quarterback). Under three games
         he is marked thin history; pricedLegs takes nobody under three, and the game hands only one
         the chart moved up (gameLegPool), so nothing new is suggested */
      for(const x of pool) x.up=x.rank!=null&&(outAt[grp]||[]).some(r=>r<x.rank);
      const cut=pool.filter(x=>(x.gp>=3||x.rank!=null)&&devOk(x,+g.w)&&(x.eff!=null?x.eff<=DEPTH[grp]:x.use>=USE_FLOOR[grp]))
                    .slice(0,DEPTH[grp]);
      for(const x of (showAll?pool:cut)) out.push({...x,starter:cut.includes(x)});
    }
    /* depth-chart starters we simply cannot project, so the gap is visible */
    const shown=new Set(out.map(x=>x.pl.id));
    const gaps=[];
    for(const id in (D||{})){
      const [t,pos,rank,nm]=D[id];
      if(t!==team||shown.has(id)) continue;
      const lead={QB:1,RB:2,WR:3,TE:1,K:1}[pos];
      if(!lead||rank>lead||gaps.some(x=>x.id===id)) continue;
      const off=S.inactive[id];
      gaps.push({id,name:nm,slot:pos+rank,out:!!off,
        why:off?inactiveWhy(off):(!S.players[id]?'no NFL history':(noHistory(S.players[id])?'no games the model counts, last season or this':'not enough games played'))});
      /* and the man who steps in, when the page cannot show him either */
      if(off){ const next=Object.keys(D).filter(j=>D[j][0]===team&&D[j][1]===pos&&D[j][2]>rank&&!S.inactive[j]).sort((a,b)=>D[a][2]-D[b][2])[0];
        if(next&&!shown.has(next)&&!gaps.some(x=>x.id===next)) gaps.push({id:next,name:D[next][3],slot:pos+D[next][2],out:false,
          why:'steps in for him; '+(!S.players[next]?'no NFL history to project':(noHistory(S.players[next])?'no games the model counts, last season or this, to project':'not enough games played to project'))}); }
    }
    byTeam[team]={opp,players:out,gaps};
  }
  return byTeam;
}
/* no game last season and none this season: a charted backup the payload carries so he can start,
   with nothing to project from. He gets no lines, so nothing prices or suggests him */
function noHistory(pl){ return !!pl&&!((pl.gp||0)+(pl.base_gp||0)); }
/* a player on a game's roster the model has nothing to project for: no history, or a charted player
   moved up whose games give no workload at all (use, rosterFor's, is 0) */
function nothingToProject(x){ return noHistory(x.pl)||(x.use!=null&&!(x.use>0)); }
function statLines(x){
  if(nothingToProject(x)) return [];
  const out=[];
  for(const stat of (GRP_STATS[x.pl.grp]||[])){
    if(NO_BET.has(stat)) continue;
    const m=MKT[stat]; if(!m) continue;
    const pr=project(x.pl,stat,x.opp,x.ctx); if(!pr) continue;
    if(m.prob){ out.push({stat,m,prob:true,p:pr.p}); continue; }
    if(pr.mu==null||!isFinite(pr.mu)) continue;
    const rs=rungs(x.pl.grp,stat,pr.mu);
    if(!rs.length) continue;
    out.push({stat,m,mu:pr.mu,rungs:rs});
  }
  return out;
}
const HEADLINE={QB:['passing_yards','passing_tds','attempts'],RB:['rushing_yards','carries','receptions'],
  WR:['receiving_yards','receptions'],TE:['receiving_yards','receptions'],K:['kick_pts','fg_made']};

/* the three biggest projections in a game, one per category, for the games list */
function gameHeadline(g){
  const roster=rosterFor(g,false);
  /* on a played game use the projection as it stood before kickoff, not one
     recomputed from results that now include this very game */
  const kept=(S.headlines&&S.headlines[String(g.w)]&&S.headlines[String(g.w)][g.id])||null;
  if(gameFinal(g)&&kept) return kept.map(x=>({k:x.k,v:{mu:x.mu,pl:S.players[x.pid]||{id:x.pid,n:x.n},team:x.team}}));
  const pick=(grps,stat)=>{
    let best=null;
    for(const team in roster) for(const x of roster[team].players){
      if(!grps.includes(x.pl.grp)||nothingToProject(x)) continue;
      const r=project(x.pl,stat,x.opp,x.ctx); if(!r||r.mu==null||!isFinite(r.mu)) continue;
      const mu=r.mu;
      if(!best||mu>best.mu) best={mu,pl:x.pl,team};
    }
    return best;
  };
  return [
    {k:'pass',v:pick(['QB'],'passing_yards')},
    {k:'rush',v:pick(['RB','QB'],'rushing_yards')},
    {k:'rec', v:pick(['WR','TE','RB'],'receiving_yards')},
  ].filter(x=>x.v);
}
function shortName(n){
  const p=String(n).split(' ');
  return p.length<2?n:p[0][0]+'. '+p.slice(1).join(' ');
}

/* ---------- odds the user has loaded, keyed by game/player/stat/threshold ---------- */
function oddsFor(gid,pid,stat,k){
  const o=S.odds&&S.odds[gid]&&S.odds[gid][pid]&&S.odds[gid][pid][stat];
  if(!o) return null;
  const v=o[String(k)];
  return (v==null||!isFinite(v))?null:v;
}
function probToAmerican(p){
  if(!(p>0&&p<1)) return null;
  return p>=0.5?-Math.round(100*p/(1-p)):Math.round(100*(1-p)/p);
}
function legKey(gid,pid,stat){ return gid+'|'+pid+'|'+stat; }
function parlayLegs(){
  return Object.entries(S.parlay||{}).map(([key,l])=>{ const x={key,...l}; delete x.pulled;
    /* (app v125) the parlay card's Pull from DraftKings (window.dkPulledFor, on the admin's device alone): what it
       pulled for this leg, put on this fresh copy only, never on S.parlay; inert without the card */
    if(typeof window!=='undefined'&&typeof window.dkPulledFor==='function'){ try{ const P=window.dkPulledFor(x); if(P) x.pulled=P; }catch(e){} }
    return x; })
    .sort((a,b)=>(a.week-b.week)||enCmp(a.name,b.name));
}

/* ---------- the market: real main lines baked in per week ---------- */
function marketLine(week,pid,stat){
  const M=PAY.mkt&&PAY.mkt[String(week)]; if(!M||!M[pid]) return null;
  return M[pid][stat]||null;
}
/* DraftKings' main line for a player and stat as the props job's last published read of ESPN had it before his game
   kicked off (PAY.espn_close, weekly.py's espn_close), or null. The record grades the model's side of it where the
   paid pull wrote no main line (from week 7 on, app v136). The number alone: never a price */
function closeLine(gid,pid,stat){
  const C=PAY.espn_close, W=C&&C.v===1&&C.weeks; if(!W||!gid) return null;
  const wk=String(+String(gid).split('_')[1]), G=W[wk]&&W[wk][gid], L=G&&G.lines&&G.lines[pid], v=L&&L[stat];
  return typeof v==='number'&&isFinite(v)&&v>0?v:null;
}
function mlProb(ml){ return ml>0?100/(ml+100):Math.abs(ml)/(Math.abs(ml)+100); }
function devigOver(over,under){
  const a=mlProb(over), b=mlProb(under); return a/(a+b);
}
/* where the market would put this player's number.
   with a real line: shift the projection until the model agrees with the
   market at that line. without one: the average gap measured against the
   market in the latest week we have lines for. */
function marketMu(pl,stat,mu,week){
  const L=marketLine(week,pl.id,stat);
  if(L&&!MKT[stat].prob){
    const target=devigOver(L.over,L.under);
    const f=m=>pOver(pl.grp,stat,m,L.line);
    /* wide bracket: the market can see a role change the model hasn't caught up to */
    let lo=Math.max(mu*0.1,0.05), hi=Math.max(mu*8,1);
    for(let i=0;i<50;i++){ const mid=(lo+hi)/2; if(f(mid)<target) lo=mid; else hi=mid; }
    let best=(lo+hi)/2, bestErr=Math.abs(f(best)-target);
    /* count stats step rather than slide, so bisection can stall on a plateau or a
       tier edge: finish with a fine sweep and keep whichever value lands closest */
    if(bestErr>0.005){
      const a=Math.log(Math.max(mu*0.1,0.05)), b=Math.log(Math.max(mu*8,1));
      for(let i=0;i<=600;i++){ const m=Math.exp(a+(b-a)*i/600); const err=Math.abs(f(m)-target);
        if(err<bestErr){ bestErr=err; best=m; } }
    }
    return best;
  }
  const s=(PAY.mkt_scale&&PAY.mkt_scale[stat])||1;
  return mu*s;
}
/* the bookmaker's cut on a single side, larger on longshots. anchored to the
   -114/-114 seen on real main lines; the tail shape is an assumption. */
function bookImplied(p){
  const lvl={light:0.6,typical:1.0,heavy:1.5}[S.margin||'typical']||1;
  const base=0.065, tail=0.5*Math.max(0,0.5-p), fav=0.13*Math.max(0,p-0.5);
  const f=1+lvl*(base+tail-fav);
  return Math.min(0.985,Math.max(0.015,p*f));
}
function bookPrice(pMarket){ return probToAmerican(bookImplied(pMarket)); }
/* the full picture for one rung: what we think, what the book would charge */
function rungView(pl,stat,mu,k,week){
  const pModel=pOver(pl.grp,stat,mu,k-0.5);
  const muM=marketMu(pl,stat,mu,week);
  const pMkt=pOver(pl.grp,stat,muM,k-0.5);
  return {pModel,pMkt,est:bookPrice(pMkt)};
}

/* ---------- DraftKings' line read on ESPN, priced by a best guess (app v107) ----------
   The owner, 15 October 2026: "if we can get free odd pulls without the prices and have you come up
   with a formula that gives the closest of what your best guess would be of that money price, that
   would be fine." A Refresh odds press reads DraftKings' player lines from ESPN's free feed in the
   visitor's browser (part3.js espnRefresh: the line, never a price); a player leg the paid pull has no
   price for, or whose line DraftKings has moved since the pull, is priced from DraftKings' line by these
   formulas and marked est. A real DraftKings price on DraftKings' current line always wins. Nothing in
   the model changes, and the formulas were fitted
   on DraftKings' own prices alone (2026 weeks 2-3, and its DET at BUF ladders of week 2), never on a
   game's result.

   On weeks they were not fitted on (4-5) the guess lands within half a point of DraftKings' real price
   on every yards line, and within about 1.5 to 3 points on receptions, passing touchdowns, the anytime
   touchdown and the yards ladder rungs, against 5 to 8 for the model's own estimate on the same legs.
   Completions, attempts, carries, rush + rec yards, interceptions, field goals, kicking points and the
   receptions and passing-TD rungs have no DraftKings price on file to test against: priced by reasoning
   alone, shown est. on the game pages, and never suggested (ESPN_TESTED in part3.js).

   DK_EST and the functions below are the research's est_price.js (October 2026, on DraftKings' own
   prices: the held-out table is in props/README.md, "Refresh odds"), with three changes: a rung also returns its fair chance (before the hold, for legFair); a
   ladder of any count (not receptions and passing touchdowns alone) is the Poisson set by the main
   line, where the yards curve would price a carries ladder far too flat; and a ladder is priced only
   on a market whose main line the formula prices. All three touch untested ladders only. The audit
   holds every price to its own copy of these constants (props/build/espn_rule.js). */
const DK_EST={
  /* DraftKings' margin, each side's fair chance times (1 + m): weeks 2-3, per stat */
  margin:{yards:0.0566,receptions:0.0599,passing_tds:0.0590,count:0.0599},
  /* the fair chance is held inside the range DraftKings itself priced (it moves a line rather than go past it) */
  clamp:{receptions:[1/3,2/3],passing_tds:[0.31,0.69],count:[0.31,0.69]},
  /* a 0.5 line is the lowest DraftKings can post, so its over is never the underdog */
  floor05:0.55,
  /* logit(fair over) = b0 + b1*ln(recYdsLine) + b2*ln(muRec) + b3*ln(muRecYds) + b4*ln(line+0.5) + b5*TE + b6*RB */
  rec:[-0.8043,0.9832,0.5807,-0.3849,-1.5382,0.1087,0.3277],
  /* no projection: b0 + b1*ln(recYdsLine) + b2*ln(line+0.5) + b3*TE + b4*RB; no yards line: b0 + b1*ln(muRec) + ... */
  recNoModel:[-1.6857,0.9139,-1.2604,0.1956,0.5013],
  recNoYds:[-0.0014,0.3610,-0.3505,-0.0211,0.0289],
  /* logit(fair over) = b0 + b1*teamImplied + b2*passYdsLine/100 + b3*line + b4*(line is 0.5); no yards line: b0 + b1*T + b2*line */
  ptd:[-2.1748,0.08940,0.6796,-1.0848,0.4490],
  ptdNoYds:[-0.8108,0.11039,-1.2846],
  /* weeks 2-3's median fair chance by line, when nothing else is known */
  recByLine:{0.5:0.650,1.5:0.476,2.5:0.501,3.5:0.480,4.5:0.485,default:0.488},
  ptdByLine:{0.5:0.627,1.5:0.432,2.5:0.356,default:0.464},
  /* a k+ rung: yards on a power curve about DraftKings' line (lam, sig), the counts a Poisson set by it;
     the price's hold on the logit, and the shortest and longest price DraftKings posts */
  rung:{lam:0.565,sig:3.50,hold:0.129,shortest:-1000,longest:2000},
  /* the anytime touchdown: lined (a, b, yd by position, pts), no line as a backup (a0, b0), the model alone (a1, b1) */
  td:{a:-3.5915,b:0.2459,yd:{QB:0.8897,RB:0.8807,WR:0.7962,TE:0.8213},pts:0.8324,a0:-1.1839,b0:0.7768,a1:0.5961,b1:1.4369},
  /* a one-sided price's overround where the week has no two-sided real line (weeks 2-5's median) */
  tdVig:1.0566,
  /* a club's lines are complete once the read is within 36 hours of kickoff with 4 receiving lines for it */
  complete:{hours:36,rec:4},
  /* a leg in the builder priced from a read older than this many hours says so */
  staleHours:24
};
const DK_YARDS=new Set(['passing_yards','rushing_yards','receiving_yards','scrim_yards']);
/* a main line's over and under, from DraftKings' line and the page's own inputs: {over, under, fair, how} */
function dkGuessPrice(o){
  const C=DK_EST, ln=Math.log, ok=v=>v!=null&&isFinite(v);
  const sig=z=>1/(1+Math.exp(-z));
  const toAm=q=>q>=0.5?-Math.round(100*q/(1-q)):Math.round(100*(1-q)/q);
  const out=(p,m,how)=>({over:toAm(p*(1+m)),under:toAm((1-p)*(1+m)),fair:p,how});
  const L=+o.line, s=o.stat;
  const hold=(p,[lo,hi])=>Math.min(hi,Math.max(L===0.5?Math.max(lo,C.floor05):lo,p));
  if(!ok(L)) return null;
  /* yards lines sit at DraftKings' own median: 50/50, -112 each way */
  if(DK_YARDS.has(s)) return out(0.5,C.margin.yards,'yards: 50/50');
  /* the other volume counts near their median (untested on DraftKings), at the count margin */
  if(s==='completions'||s==='attempts'||s==='carries'||s==='kick_pts') return out(0.5,C.margin.count,s==='kick_pts'?'untested: 50/50':'count: 50/50');
  if(s==='receptions'){
    const te=o.grp==='TE'?1:0, rb=o.grp==='RB'?1:0, Y=o.recYdsLine;
    const haveY=ok(Y)&&Y>0, haveM=ok(o.muRec)&&o.muRec>0&&ok(o.muRecYds)&&o.muRecYds>0;
    let z, how;
    if(haveY&&haveM){ const b=C.rec; z=b[0]+b[1]*ln(Y)+b[2]*ln(o.muRec)+b[3]*ln(o.muRecYds)+b[4]*ln(L+0.5)+b[5]*te+b[6]*rb; how='receptions: yards line + model'; }
    else if(haveY){ const b=C.recNoModel; z=b[0]+b[1]*ln(Y)+b[2]*ln(L+0.5)+b[3]*te+b[4]*rb; how='receptions: yards line only'; }
    else if(ok(o.muRec)&&o.muRec>0){ const b=C.recNoYds; z=b[0]+b[1]*ln(o.muRec)+b[2]*ln(L+0.5)+b[3]*te+b[4]*rb; how='receptions: model only'; }
    else return out(C.recByLine[L]??C.recByLine.default,C.margin.receptions,'receptions: line only');
    return out(hold(sig(z),C.clamp.receptions),C.margin.receptions,how);
  }
  if(s==='passing_tds'){
    if(ok(o.teamImplied)&&ok(o.passYdsLine)){ const b=C.ptd;
      return out(hold(sig(b[0]+b[1]*o.teamImplied+b[2]*o.passYdsLine/100+b[3]*L+b[4]*(L===0.5?1:0)),C.clamp.passing_tds),C.margin.passing_tds,'passing TDs: implied + yards line'); }
    if(ok(o.teamImplied)){ const b=C.ptdNoYds;
      return out(hold(sig(b[0]+b[1]*o.teamImplied+b[2]*L),C.clamp.passing_tds),C.margin.passing_tds,'passing TDs: implied only'); }
    return out(C.ptdByLine[L]??C.ptdByLine.default,C.margin.passing_tds,'passing TDs: line only');
  }
  /* no DraftKings price on file for these: a Poisson on the model's projection, held to the count range. UNTESTED */
  if(s==='passing_interceptions'||s==='fg_made'){
    if(!(ok(o.mu)&&o.mu>0)) return out(0.5,C.margin.count,'untested: 50/50');
    let t=Math.exp(-o.mu), cdf=0; for(let i=0;i<=Math.floor(L);i++){ cdf+=t; t*=o.mu/(i+1); }
    return out(hold(1-cdf,C.clamp.count),C.margin.count,'untested: Poisson on the projection');
  }
  return null;
}
/* a k+ rung's fair chance from DraftKings' line: on yards a power curve about the line, anchored at
   fair (50/50 on yards); stat 'receptions' (every count) a Poisson whose chance of the line's over is fair */
function rungFairGuess(stat,line,k,fair){
  const R=DK_EST.rung, f0=(fair>0&&fair<1)?fair:0.5;
  const Phi=z=>{                       /* standard normal cdf, Abramowitz-Stegun 7.1.26 (|err| < 1.5e-7) */
    const x=Math.abs(z)/Math.SQRT2, t=1/(1+0.3275911*x);
    const e=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);
    return z>=0?0.5*(1+e):0.5*(1-e);
  };
  const PhiInv=p=>{                    /* by bisection: only used when fair is not 0.5 */
    if(p===0.5) return 0; let lo=-8, hi=8;
    for(let i=0;i<60;i++){ const m=(lo+hi)/2; if(Phi(m)<p) lo=m; else hi=m; }
    return (lo+hi)/2;
  };
  let p;
  if(stat==='receptions'){
    const sf=(m,n)=>{ let s=0, t=Math.exp(-m); for(let i=0;i<n;i++){ s+=t; t*=m/(i+1); } return Math.max(1e-9,1-s); };
    const n0=Math.floor(line)+1; let lo=0.01, hi=40;
    for(let i=0;i<80;i++){ const m=(lo+hi)/2; if(sf(m,n0)<f0) lo=m; else hi=m; }
    p=sf((lo+hi)/2,Math.ceil(k-1e-9));
  } else {
    const t=v=>Math.pow(Math.max(v,0),R.lam);
    p=1-Phi((t(k-0.5)-t(line))/R.sig+PhiInv(1-f0));
  }
  return Math.min(Math.max(p,1e-6),1-1e-6);
}
/* a rung's price from its fair chance: the hold on the logit, capped to what DraftKings posts */
function rungPriceOf(p){
  const R=DK_EST.rung, q=1/(1+Math.exp(-(Math.log(p/(1-p))+R.hold)));
  const am=q>=0.5?-Math.round(100*q/(1-q)):Math.round(100*(1-q)/q);
  return am<0?Math.max(am,R.shortest):Math.min(am,R.longest);
}
/* the anytime touchdown: the touches that score his touchdown (a QB's runs, a back's runs and catches,
   a receiver's or tight end's catches) where DraftKings lines them; else, his club's lines complete
   and he no charted starter, DraftKings treats him as a backup; else the model alone.
   (app v138) tdBranch says which: 'lined', 'backup' or 'model'. Against DraftKings' real prices of weeks 2 to 6 the lined
   branch lands within about 1.5 implied points in every band (the held-out weeks 4 to 6 too) and the backup within half
   a point; the model alone was all but untested (54 legs) and runs high where it matters, its fair chance +3.1 points
   over DraftKings' where it states 45%+ and +8.9 at 70%+, so a touchdown it prices is no tested kind (espnPrice) */
function tdBranch({grp,rushLine=null,recLine=null,gameLined=true,starter=false}){
  const ok=v=>v!=null&&isFinite(v), parts=grp==='QB'?[rushLine]:grp==='RB'?[rushLine,recLine]:[recLine];
  return parts.some(ok)&&DK_EST.td.yd[grp]!=null?'lined':(gameLined&&!starter?'backup':'model');
}
function guessTdPrice(o){
  const {p,grp,rushLine=null,recLine=null,teamImplied=null}=o, b=tdBranch(o);
  if(!(p>0&&p<1)) return null;
  const C=DK_EST.td, logit=x=>Math.log(x/(1-x)), ok=v=>v!=null&&isFinite(v);
  const parts=grp==='QB'?[rushLine]:grp==='RB'?[rushLine,recLine]:[recLine];
  const have=parts.filter(ok);
  let z;
  if(b==='lined'){
    const yards=Math.max(0.5,have.reduce((s,v)=>s+v,0));
    const pts=Math.min(40,Math.max(10,ok(teamImplied)?teamImplied:22));
    z=C.a+C.b*logit(p)+C.yd[grp]*Math.log(yards)+C.pts*Math.log(pts/22);
  } else if(b==='backup'){
    z=C.a0+C.b0*logit(p);
  } else {
    z=C.a1+C.b1*logit(p);
  }
  const q=Math.min(1000/1100,Math.max(100/2100,1/(1+Math.exp(-z))));
  return q>=0.5?-Math.round(100*q/(1-q)):Math.round(100*(1-q)/q);
}
/* one entry point. leg.kind: 'main' (side 'over'|'under'), 'rung' (k), 'td'. Returns {price, fair, how}
   or null; fair is the side's own chance before the margin (a rung's before the hold; none for the
   touchdown, whose fair chance legFair takes from its price). The k = line + 0.5 rung is the main
   line's over, so it is priced as the main line (-112 on yards), never as a rung. leg.mainFair, where
   the paid pull has the main line at this number, anchors a count ladder on DraftKings' own fair chance */
function estPrice(leg){
  if(!leg) return null;
  if(leg.kind==='td'){ const price=guessTdPrice(leg), alone=tdBranch(leg)==='model'; return price==null?null:{price,fair:null,how:alone?'anytime TD: the model alone':'anytime TD',alone}; }
  const main=dkGuessPrice(leg);
  if(leg.kind==='main') return main&&{price:leg.side==='under'?main.under:main.over,fair:leg.side==='under'?1-main.fair:main.fair,how:main.how};
  if(leg.kind==='rung'){
    /* a ladder only on a market the formula prices (DraftKings posts no field goal attempts) */
    if(!main||!(leg.line>0)||!(leg.k>0)) return null;
    if(Math.abs(leg.k-0.5-leg.line)<1e-9) return main&&{price:main.over,fair:main.fair,how:main.how+' (the main line)'};
    const yards=DK_YARDS.has(leg.stat);
    const f=yards?0.5:((leg.mainFair>0&&leg.mainFair<1)?leg.mainFair:(main?main.fair:0.5));
    const p=rungFairGuess(yards?leg.stat:'receptions',leg.line,leg.k,f);
    return {price:rungPriceOf(p),fair:p,how:'rung from the main line'};
  }
  return null;
}

/* ---------- kickoff lock ---------- */
/* schedule times are US Eastern: daylight time from the second Sunday of March to the first
   Sunday of November (the change is at 2am, when no game is played), for the date's own year */
function easternOffset(d){
  const y=+String(d).slice(0,4), m=+String(d).slice(5,7), day=+String(d).slice(8,10);
  const sunday=(mon,nth)=>{ const first=new Date(Date.UTC(y,mon-1,1)).getUTCDay(); return 1+(7-first)%7+7*(nth-1); };
  const dst=(m>3&&m<11)||(m===3&&day>=sunday(3,2))||(m===11&&day<sunday(11,1));
  return dst?'-04:00':'-05:00';
}
function kickoff(g){
  if(!g.d) return null;
  const t=g.t||'13:00';
  const dt=new Date(`${g.d}T${t}:00${easternOffset(g.d)}`);
  return isNaN(dt)?null:dt;
}
function gameStarted(g){ const k=kickoff(g); return !!k&&Date.now()>=k.getTime(); }
function hasScore(g){ return g.hs!=null&&g.as!=null&&isFinite(g.hs)&&isFinite(g.as); }
/* final once a score is in, or once four hours have passed since kickoff */
function gameFinal(g){ if(hasScore(g)) return true; const k=kickoff(g); return !!k&&Date.now()>=k.getTime()+4*3600*1000; }
function actualFor(week,pid){ return (S.actuals&&S.actuals[String(week)]&&S.actuals[String(week)][pid])||null; }
/* who took part in a finished game, by nflverse's snap counts as the props job baked them (PAY.snaps:
   week -> game -> club -> the players the page projects who took a snap and have no stat line;
   weekly.py's who_played). true: he took a snap. false: his club's snaps are in and he took none (or,
   with no club on the leg, both clubs' are in). null: no word on his club yet */
function tookPart(l){
  const W=PAY&&PAY.snaps&&PAY.snaps[String(l.week)], G=W&&W[l.gid]; if(!G) return null;
  for(const t in G) if((G[t]||[]).includes(l.pid)) return true;
  const team=l.team||(S.players&&S.players[l.pid]&&S.players[l.pid].team);
  if(team&&G[team]) return false;
  const g=S.sched.find(x=>x.id===l.gid);
  return g&&G[g.h]&&G[g.a]?false:null;
}
/* Out on that week's injury report: the payload keeps the current week's report and every earlier
   week's Outs */
function reportedOut(week,pid){
  return ((PAY&&PAY.injuries)||[]).some(r=>r&&r.gsis_id===pid&&+r.week===+week&&+r.season===SEASON&&String(r.report_status||'').trim()==='Out');
}
/* did a leg land? null while the stats for that week haven't been loaded */
function settleLeg(l){
  if(isGameLeg(l)) return settleGameLeg(l);
  let a=actualFor(l.week,l.pid);
  /* no stat line once his game's stats are in. nflverse writes a player's week only when he has a
     stat, so that alone is not "did not play": a receiver never targeted has none, and a book grades
     a player who takes part in one play on what he did. He took a snap: graded on zero (an over and a
     rung lose, an under wins). His club's snaps are in without him: void. No snap counts for his club
     yet: void if that week's injury report had him Out, otherwise it waits */
  if(!a){
    if(!(l.gid&&S.processedGames&&S.processedGames[l.gid])) return null;
    const took=tookPart(l);
    if(took===false) return 'void';
    if(took===null) return reportedOut(l.week,l.pid)?'void':null;
    a=rowStats({});
  }
  const v=a[l.stat]; if(v==null) return null;
  if(l.stat==='any_td'){ const k=l.k||1; if(k>=2){ if(a.tds==null) return null; return a.tds>=k?'win':'loss'; } return v>=1?'win':'loss'; }
  if(l.main){ if(v===l.k) return 'push'; return (l.side==='under'?v<l.k:v>l.k)?'win':'loss'; }
  return v>=l.k?'win':'loss';
}
/* ---------- live tracking: ESPN's public feeds ----------
   Free, no key, no quota: this never touches the odds API. Everything here is pure -- it
   takes a payload and returns numbers -- so the audit can test it without a network. */
const ESPN_SB='https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard';
const ESPN_SUM='https://site.api.espn.com/apis/site/v2/sports/football/nfl/summary?event=';
const ESPN_AB={WSH:'WAS',LAR:'LA',JAC:'JAX'};          /* ESPN's abbreviation -> ours, where they differ */
const espnAb=a=>{const u=String(a||'').toUpperCase(); return ESPN_AB[u]||u;};
/* a name both sources can agree on: no case, accents, punctuation or suffix */
function normName(n){ return String(n||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[.'\u2019]/g,'').replace(/-/g,' ').replace(/\b(jr|sr|ii|iii|iv)\b/g,'').replace(/\s+/g,' ').trim(); }
/* last name plus first initial. Inside one team that is unique in practice, and it survives
   "A.J." against "AJ" and "Marvin Harrison Jr." against "Marvin Harrison". */
function nameKey(n){ const p=normName(n).split(' ').filter(Boolean); if(!p.length) return '';
  return p[p.length-1]+'|'+p[0][0]; }
/* where each stat we bet on sits in ESPN's box score: the group, the column's label, and for
   the two columns that carry a pair ("C/ATT", "FG") which side of the slash. Read by label
   and never by position, so a column added upstream cannot silently shift the numbers. */
const ESPN_COL={
  completions:['passing','C/ATT',0], attempts:['passing','C/ATT',1],
  passing_yards:['passing','YDS'], passing_tds:['passing','TD'], passing_interceptions:['passing','INT'],
  carries:['rushing','CAR'], rushing_yards:['rushing','YDS'],
  receptions:['receiving','REC'], receiving_yards:['receiving','YDS'], targets:['receiving','TGTS'],
  fg_made:['kicking','FG',0], fg_att:['kicking','FG',1], kick_pts:['kicking','PTS']};
function espnNum(s){ if(s==null) return null; const v=parseFloat(String(s).replace(/,/g,'')); return isFinite(v)?v:null; }
/* one player's line out of a summary payload, keyed by our own stat names */
function espnStats(sum,team,who){
  const tm=espnAb(team), out={}; let seen=false;
  const sides=((sum&&sum.boxscore&&sum.boxscore.players)||[]).filter(b=>espnAb(b.team&&b.team.abbreviation)===tm);
  const nmOf=a=>(a.athlete&&(a.athlete.displayName||a.athlete.shortName))||'';
  /* the whole name first: two on one team can share a last name and an initial (Bijan and
     Brian Robinson), and matching on that alone hands one of them the other's numbers. Last
     name plus initial only when nobody on the team carries the whole name. */
  const full=normName(who);
  const whole=sides.some(b=>(b.statistics||[]).some(g=>(g.athletes||[]).some(a=>normName(nmOf(a))===full)));
  const want=whole?full:nameKey(who), keyOf=whole?normName:nameKey;
  for(const b of sides){
    for(const grp of (b.statistics||[])){
      const labels=(grp.labels||[]).map(x=>String(x).toUpperCase());
      for(const a of (grp.athletes||[])){
        const nm=nmOf(a);
        if(keyOf(nm)!==want) continue;
        seen=true;
        for(const stat in ESPN_COL){
          const c=ESPN_COL[stat]; if(c[0]!==grp.name) continue;
          const i=labels.indexOf(c[1]); if(i<0) continue;
          let raw=(a.stats||[])[i];
          if(c[2]!=null) raw=String(raw==null?'':raw).split('/')[c[2]];
          const v=espnNum(raw); if(v!=null) out[stat]=v;
        }
        /* a touchdown he scored himself, which is what the board's "scores a touchdown" means */
        if(grp.name==='rushing'||grp.name==='receiving'){
          const i=labels.indexOf('TD');
          if(i>=0){ const v=espnNum((a.stats||[])[i]); if(v!=null) out.tds=(out.tds||0)+v; }
        }
      }
    }
  }
  if(!seen) return null;                                  /* not on the sheet: say so, don't guess zero */
  if(out.rushing_yards!=null||out.receiving_yards!=null)
    out.scrim_yards=(out.rushing_yards||0)+(out.receiving_yards||0);
  out.any_td=out.tds||0;
  return out;
}
/* where a player leg stands. state: pre | live | post */
function liveLeg(leg,val,state){
  const k=+leg.k, r={val,k,state:'pending',need:null};
  if(state==='pre') return r;
  if(val==null){ r.state='unknown'; return r; }
  const done=state==='post';
  if(leg.stat==='any_td'||!leg.main){                     /* "k or more" */
    if(val>=k) r.state='hit'; else { r.need=k-val; r.state=done?'missed':'live'; }
    return r;
  }
  if(leg.side==='under'){                                 /* gone the moment it busts */
    if(val>k) r.state='missed'; else { r.state=done?(val===k?'push':'hit'):'live'; r.need=+(k-val).toFixed(2); }
    return r;
  }
  if(val>k) r.state='hit'; else { r.need=+(k-val).toFixed(2); r.state=done?(val===k?'push':'missed'):'live'; }
  return r;
}
/* where a team leg stands, off the scoreboard alone. sc: {home,away,hs,as,state} */
function liveGameLeg(leg,sc){
  if(!sc||sc.state==='pre') return {val:null,k:+leg.k||0,need:null,state:'pending'};
  const isHome=leg.team===sc.home, mine=isHome?sc.hs:sc.as, theirs=isHome?sc.as:sc.hs;
  if(mine==null||theirs==null) return {val:null,k:+leg.k||0,need:null,state:'unknown'};
  const done=sc.state==='post';
  /* a game total: points only go up, so an over is won the moment the total passes the line
     and an under lost; each otherwise waits for the final */
  if(leg.stat==='total'){ const t=sc.hs+sc.as, k=+leg.k||0, under=leg.side==='under';
    if(t>k) return {val:t,k,need:null,state:under?'missed':'hit'};
    return {val:t,k,need:under?null:+(k-t).toFixed(1),state:done?(t===k?'push':(under?'hit':'missed')):'live'}; }
  if(leg.stat==='ml'){ const up=mine-theirs;
    return {val:up,k:0,need:null,state:done?(up>0?'hit':(up===0?'push':'missed')):'live'}; }
  const m=mine-theirs+(+leg.k||0);                        /* the line is from this team's side */
  return {val:m,k:0,need:null,state:done?(m>0?'hit':(m===0?'push':'missed')):'live'};
}
/* a scoreboard payload down to the games we care about, keyed by our own game id */
function espnGames(sb,sched){
  const out={};
  for(const e of ((sb&&sb.events)||[])){
    const c=(e.competitions&&e.competitions[0])||{}, cs=c.competitors||[];
    const home=cs.find(x=>x.homeAway==='home'), away=cs.find(x=>x.homeAway==='away');
    if(!home||!away) continue;
    const h=espnAb(home.team&&home.team.abbreviation), a=espnAb(away.team&&away.team.abbreviation);
    const g=(sched||[]).find(x=>x.h===h&&x.a===a); if(!g) continue;
    const st=((c.status||e.status||{}).type)||{};
    /* the kickoff, so a reader can put games in the order they are played */
    const when=Date.parse(String(e.date||c.date||''));
    out[g.id]={eid:String(e.id),home:h,away:a,hs:espnNum(home.score),as:espnNum(away.score),
      state:st.state==='post'?'post':(st.state==='in'?'live':'pre'),clock:String(st.shortDetail||st.detail||''),
      kick:isFinite(when)?when:null};
  }
  return out;
}

/* ---------- the betting model's parlays, read across ----------
   One origin serves both sites, so its key is readable here. Read only and defensively:
   this page never writes to it, storage can be refused outright, and a malformed entry is
   skipped rather than guessed at. Both apps use nflverse game ids, so nothing is translated. */
const BET_KEY='x_nfl_viewer_picks_2026';
function bettingParlays(raw){
  if(raw===undefined){ try{ raw=localStorage.getItem(BET_KEY); }catch(e){ return []; } }
  if(!raw) return [];
  let v=null; try{ v=JSON.parse(raw); }catch(e){ return []; }
  const build=v&&v.bank&&v.bank.build;
  if(!Array.isArray(build)) return [];
  const out=[];
  for(const b of build){
    if(!b||b.type!=='parlay'||!Array.isArray(b.legs)) continue;
    const legs=[];
    for(const l of b.legs){
      if(!l||!l.game_id||!l.pick) continue;
      const ml=(l.ml==null||!isFinite(+l.ml))?null:+l.ml;
      legs.push({gid:String(l.game_id),team:String(l.pick),stat:'ml',k:0,side:'over',main:false,grp:'TEAM',
        name:TEAM_NAMES[l.pick]||String(l.pick),label:'To win',price:ml,week:+b.week||null});
    }
    if(legs.length<2) continue;                       /* two legs or it is not a parlay */
    const dec=legs.reduce((a,l)=>a*(l.price==null?1:(mlToDec(l.price)||1)),1);
    const stake=Math.max(0,+b.stake||0);
    out.push({id:String(b.id||''),week:+b.week||null,stake,legs,dec,
      priced:legs.every(l=>l.price!=null),payout:stake*dec});
  }
  return out;
}

/* ---------- track record: every frozen pre-game chance against what happened ----------
   Reads only S.projections (frozen at grade time) and S.actuals. Snapshots written before
   v27 hold just the projection; their rungs are rebuilt from it with the same static tables,
   which gives the identical pre-game chance. A player with no stat line is skipped; one who
   played in his role with none has the job's row of zeros in PAY.stats (from_snaps), and is scored
   on it, as a leg on him is graded. A book main line is scored on the side the model favoured; a push is skipped.
   Where a price exists (a rung price the job pulled, or the book's main-line price) it rides along as
   ml (American) and imp (the book's implied chance, cut included). */
function trackRecord(){
  const out=[]; const P=S.projections||{};
  const gidOf=(w,team)=>{ const g=S.sched.find(x=>+x.w===+w&&(x.h===team||x.a===team)); return g?g.id:null; };
  const priced=(r,ml)=>{ if(ml!=null&&isFinite(ml)&&ml!==0){ r.ml=ml; r.imp=mlProb(ml); } return r; };
  for(const w in P){
    const A=S.actuals&&S.actuals[w]; if(!A) continue;
    for(const pid in P[w]){
      const a=A[pid]; if(!a) continue;
      const pl=S.players[pid]; const grp=pl?pl.grp:null;
      const gid=gidOf(w,a.team);
      for(const stat in P[w][pid]){
        const sn=P[w][pid][stat]; if(!sn) continue;
        const v=a[stat]; if(v==null||!isFinite(v)) continue;
        if(sn.p!=null){ out.push(priced({w:+w,pid,stat,kind:'td',k:1,p:sn.p,hit:v>=1?1:0},gid?oddsFor(gid,pid,'any_td',1):null)); continue; }
        if(sn.mu==null||!isFinite(sn.mu)) continue;
        let r=sn.r; if(!r&&grp) r=rungs(grp,stat,sn.mu).map(x=>[x.k,x.p]);
        for(const [k,p] of (r||[])) if(p>0&&p<1) out.push(priced({w:+w,pid,stat,kind:'rung',k,p,hit:v>=k?1:0},gid?oddsFor(gid,pid,stat,k):null));
        let ml=sn.ml;
        if(!ml&&grp){ const L=marketLine(+w,pid,stat), c=L?null:closeLine(gid,pid,stat);
          if(L) ml=[L.line,pOver(grp,stat,sn.mu,L.line)]; else if(c!=null) ml=[c,pOver(grp,stat,sn.mu,c)]; }
        /* a book line is scored on the side the model favoured, the one you would have bet */
        if(ml&&ml[1]>0&&ml[1]<1&&v!==ml[0]){
          const over=ml[1]>=0.5; const L=marketLine(+w,pid,stat);
          out.push(priced({w:+w,pid,stat,kind:'main',k:ml[0],side:over?'over':'under',p:over?ml[1]:1-ml[1],hit:(over?v>ml[0]:v<ml[0])?1:0},L?(over?L.over:L.under):null));
        }
      }
    }
  }
  return out;
}
/* summarise a set of graded lines: how many, what was said on average, what happened,
   and the noise margin (two standard errors) that a hit rate of that size carries */
function trackSummary(rows){
  const n=rows.length; if(!n) return {n:0,said:null,hit:null,diff:null,margin:null};
  const said=rows.reduce((a,r)=>a+r.p,0)/n, hit=rows.reduce((a,r)=>a+r.hit,0)/n;
  return {n,said,hit,diff:hit-said,margin:2*Math.sqrt(Math.max(said*(1-said),0.01)/n)};
}
function settleParlay(p){
  const res=p.legs.map(settleLeg);
  if(res.some(r=>r===null)) return {status:'pending',legs:res};
  if(res.some(r=>r==='loss')) return {status:'lost',legs:res};
  if(res.every(r=>r==='push'||r==='void')) return {status:'void',legs:res};
  return {status:'won',legs:res};
}
/* what a settled parlay returns: a void or pushed leg comes out and the rest pay at their own
   prices, the way a book settles it, so the locked payout is divided by that leg's price */
function settledReturn(p,s){
  s=s||settleParlay(p);
  if(s.status==='lost') return 0;
  if(s.status==='void') return p.stake;
  if(s.status!=='won') return null;
  let pay=p.payout;
  s.legs.forEach((r,i)=>{ if(r==='void'||r==='push'){ const d=mlToDec(p.legs[i]&&p.legs[i].price); if(d) pay/=d; } });
  return Math.max(p.stake,pay);
}

/* the week the season is actually on: the earliest one still having games played.
   uploading stats no longer pushes this forward on its own. */
function liveWeek(){
  const ws=[...new Set(PAY.sched.map(g=>+g.w))].sort((a,b)=>a-b);
  for(const w of ws){ if(S.sched.some(g=>+g.w===w&&!gameFinal(g))) return w; }
  return ws[ws.length-1];
}
function weekOpen(w){ return w<=liveWeek(); }
/* every regular-season game final: the model covers the regular season, and says so */
function seasonOver(){ return !!(S&&S.sched&&S.sched.length)&&S.sched.every(g=>gameFinal(g)); }
/* where a game's lines came from: DraftKings' pull while it is under a day old, nflverse's
   posted line (the one the Matchups tab showed until it went on 22 October 2026) after that. null
   for a payload that does not say. */
function lineSource(g){
  if(!g||!g.ls) return null;
  /* (app v107) DraftKings' lines a Refresh odds press read on ESPN, dated as the press's status line dates them */
  if(g.ls==='dk'){ let gl=null; try{ gl=typeof ESPN_GL==='object'&&ESPN_GL?ESPN_GL[g.id]:null; }catch(e){}
    if(gl&&gl.at) return 'DraftKings’, read from ESPN by Refresh odds '+espnWhen(gl.at);
    /* (app v125) the props job's own read of ESPN, published with the payload */
    if(g.lsr==='espn') return 'DraftKings’, read from ESPN '+espnWhen(g.lat);
    const t=g.lat?new Date(g.lat):null;
    return 'DraftKings'+(t&&isFinite(t)?', pulled '+t.toLocaleString(undefined,{weekday:'short',hour:'numeric',minute:'2-digit'}):''); }
  return "nflverse's posted line";
}
