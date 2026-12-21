// Dashboard beranda (Phase 1). Hanya MEMBACA state; tidak menulis localStorage.
// Variabel dari bundel: j (JSX), li (Link), _a (soal), sa/da (ikon buku & game).
function DbHome({state:s,best:b}){
  const h=s.history, last=h[0], xp=Math.max(0,s.xp), lv=Math.floor(xp/100)+1, inLv=xp%100,
    best=Number.isFinite(b)?Math.min(100,Math.max(0,Math.round(b))):0,
    day=new Date(), tips=['Periksa keteraturan R-R sebelum menghitung frekuensi.',..._a.map(q=>`${q.choices[q.answer]}: ${q.learningPoint}`)],
    tip=tips[Math.floor((day.getTime()-day.getTimezoneOffset()*6e4)/864e5)%tips.length],
    el=(t,c,children,more)=>j.jsx(t,{className:c,children,...more}),
    els=(t,c,children,more)=>j.jsxs(t,{className:c,children,...more}),
    bar=(value,label)=>el('div','db-bar',el('span',void 0,void 0,{style:{width:value+'%'}}),
      {role:'progressbar','aria-label':label,'aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':value}),
    next=!last?{to:'/materi',title:'Kenali irama dasar',note:'Baca materi sebelum kuis pertama Anda.',cta:'Mulai belajar',icon:sa}
      :best<100?{to:'/game',title:'Level 1: irama satu lead',note:`Skor terakhir ${last.score}/${last.total}. Coba tingkatkan hasilnya.`,cta:'Lanjutkan latihan',icon:da}
      :{to:'/materi',title:'Ulas materi irama',note:'Skor terbaik Anda sudah 100%.',cta:'Buka materi',icon:sa};
  return els('div','db',[
    els('header','db-head',[
      el('span','db-mark',el('svg',void 0,el('path',void 0,void 0,{d:'M2 17h7l2-4 3 4h2l3-13 4 20 3-7h2l2-3 2 3h2'}),{viewBox:'0 0 34 28','aria-hidden':true})),
      els('div',void 0,[el('h1',void 0,'ECG QUIZ'),el('p',void 0,'Learn • Play • Master')])]),
    els('section','db-hero',[
      el('h2',void 0,`Halo, ${s.name||'rekan sejawat'}!`),
      el('p',void 0,'Latih mata Anda membaca irama jantung.'),
      el('img',void 0,void 0,{src:'ecg/rhythm/nsr.svg',alt:'Ilustrasi irama sinus'})]),
    els('section','db-card',[
      els('div','db-row',[el('h2',void 0,`Level XP ${lv}`),el('strong',void 0,`${xp} XP`)]),
      bar(inLv,'XP menuju level berikutnya'),
      el('p','db-sub',`${100-inLv} XP lagi ke level ${lv+1}`),
      el('hr'),
      els('div','db-row',[el('h3',void 0,'Penguasaan Level 1'),el('strong',void 0,`${best}%`)]),
      bar(best,'Skor terbaik Level 1'),
      el('p','db-sub',h.length?`Skor terbaik dari ${h.length>=50?'50 kuis terakhir':h.length+' kuis'}`:'Terisi setelah kuis pertama Anda')],
      {'aria-label':'XP dan progres belajar'}),
    els('section','db-next',[
      el('h2',void 0,'Lanjutkan belajar'),
      els('div','db-next-body',[el('span','db-icon',j.jsx(next.icon,{size:24})),
        els('div',void 0,[el('h3',void 0,next.title),el('p',void 0,next.note)])]),
      j.jsx(li,{className:'db-cta',to:next.to,children:next.cta})]),
    els('section',void 0,[
      el('h2','db-title','Level belajar'),
      els('div','db-levels',[
        els(li,'db-level db-level-on',[el('span','db-num','Level 1'),el('h3',void 0,'Irama satu lead'),el('span','db-state','Mainkan kuis')],{to:'/game'}),
        ...['Gangguan konduksi','EKG 12 lead','Kasus klinis'].map((t,i)=>j.jsxs('div',{className:'db-level db-level-off',children:[
          el('span','db-num',`Level ${i+2}`),el('h3',void 0,t),el('span','db-state','Belum tersedia')]},t))])]),
    els('section',void 0,[
      els('div','db-row',[el('h2','db-title','Aktivitas terbaru'),h.length>0&&j.jsx(li,{className:'db-more',to:'/progres',children:'Lihat semua'})]),
      h.length?el('ul','db-list',h.slice(0,3).map((r,i)=>j.jsxs('li',{children:[
          els('div',void 0,[el('b',void 0,'Kuis irama'),el('time',void 0,new Date(r.date).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),{dateTime:r.date})]),
          els('div','db-score',[el('b',void 0,`${r.score}/${r.total}`),el('span',void 0,`+${r.xp} XP`)])]},`${r.date}-${i}`)))
        :els('div','db-empty',[el('p',void 0,'Belum ada kuis. Hasil Anda akan muncul di sini.'),j.jsx(li,{className:'db-more',to:'/game',children:'Mulai kuis pertama'})])]),
    els('aside','db-tip',[
      el('h2',void 0,'Tip EKG hari ini'),
      el('p',void 0,tip)])]);
}
