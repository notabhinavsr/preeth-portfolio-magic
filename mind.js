(() => {
  const $ = (s, el = document) => el.querySelector(s);

  /* ---------- Questions ---------- */
  const Q = {
    real: 'Is your character a real person?',
    male: 'Is your character male?',
    indian: 'Is your character from India?',
    malayali: 'Is your character connected to Kerala?',
    tamil: 'Is your character connected to Tamil Nadu or Tamil cinema?',
    telugu: 'Is your character from Telugu cinema?',
    bollywood: 'Is your character from Bollywood?',
    alive: 'Is your character still alive?',
    old: 'Was your character born before 1970?',
    actor: 'Is your character a film actor or actress?',
    sports: 'Is your character known for sports?',
    cricket: 'Does your character play cricket?',
    football: 'Does your character play football?',
    captain: 'Has your character captained a national team?',
    music: 'Is your character known for music or singing?',
    politics: 'Is your character a politician or a national leader?',
    science: 'Is your character a scientist or an inventor?',
    business: 'Is your character a famous business person?',
    author: 'Is your character known as a writer?',
    cartoon: 'Is your character from a cartoon or animation?',
    comic: 'Did your character first appear in a comic book?',
    superhero: 'Is your character a superhero?',
    marvel: 'Is your character from Marvel?',
    dc: 'Is your character from DC?',
    japan: 'Is your character from Japan?',
    animal: 'Is your character an animal?',
    magic: 'Does your character do magic?',
    child: 'Is your character a child?',
    fly: 'Can your character fly?',
    mask: 'Does your character wear a mask or helmet?',
    villain: 'Is your character a villain?',
    usa: 'Is your character from the USA?',
    europe: 'Is your character from Europe?',
    samerica: 'Is your character from South America?',
    director: 'Has your character directed a film?',
    starkid: "Is your character's parent a famous film personality?",
    veryold: 'Was your character born before 1950?',
    keeper: 'Is your character a wicket-keeper?',
    worldcup: 'Has your character won the FIFA World Cup?',
    cat: 'Is your character a cat?',
    disney: 'Is your character a Disney character?',
    glasses: 'Does your character usually wear glasses?',
  };

  /* ---------- Characters: name | tags (tag or tag:value) | subtitle ---------- */
  const RAW = `
Mohanlal|real male indian malayali alive old actor director|Malayalam superstar
Mammootty|real male indian malayali alive old actor|Malayalam megastar
Dulquer Salmaan|real male indian malayali alive actor starkid music:.3|Malayalam actor
Fahadh Faasil|real male indian malayali alive actor starkid|Malayalam actor
Prithviraj Sukumaran|real male indian malayali alive actor director starkid|Malayalam actor
Manju Warrier|real indian malayali alive actor|Malayalam actress
Nayanthara|real indian malayali tamil alive actor|Lady Superstar
K. S. Chithra|real indian malayali alive old music|Playback singer
K. J. Yesudas|real male indian malayali alive old music veryold|Playback singer
Gopinath Muthukad|real male indian malayali alive old magic|Magician
Mentalist Preeth Azhikode|real male indian malayali alive magic glasses|That's me!
Sanju Samson|real male indian malayali alive sports cricket keeper|Cricketer
Shashi Tharoor|real male indian malayali alive old politics author|Politician & author
Pinarayi Vijayan|real male indian malayali alive old politics veryold|Politician
Rajinikanth|real male indian tamil alive old actor|Thalaivar
Vijay|real male indian tamil alive actor politics:.5|Thalapathy
Kamal Haasan|real male indian tamil alive old actor politics:.6 director|Ulaganayagan
A. R. Rahman|real male indian tamil alive old music|Mozart of Madras
Allu Arjun|real male indian telugu alive actor starkid|Telugu star
Prabhas|real male indian telugu alive actor|Telugu star
Shah Rukh Khan|real male indian bollywood alive old actor|King Khan
Amitabh Bachchan|real male indian bollywood alive old actor veryold|Big B
Salman Khan|real male indian bollywood alive old actor|Bollywood star
Deepika Padukone|real indian bollywood alive actor|Bollywood actress
Priyanka Chopra|real indian bollywood alive actor music:.3|Global actress
Alia Bhatt|real indian bollywood alive actor starkid|Bollywood actress
Sachin Tendulkar|real male indian alive sports cricket captain|God of Cricket
Virat Kohli|real male indian alive sports cricket captain|Cricketer
MS Dhoni|real male indian alive sports cricket captain keeper|Captain Cool
Rohit Sharma|real male indian alive sports cricket captain|Hitman
Smriti Mandhana|real indian alive sports cricket captain:.5|Cricketer
Sunil Chhetri|real male indian alive sports football captain|Footballer
P. V. Sindhu|real indian alive sports|Badminton champion
Neeraj Chopra|real male indian alive sports|Olympic champion
Lionel Messi|real male alive sports football captain samerica worldcup|Football legend
Cristiano Ronaldo|real male alive sports football captain europe|Football legend
Neymar|real male alive sports football captain samerica|Footballer
Mahatma Gandhi|real male indian old politics author:.6 glasses veryold|Father of the Nation
A. P. J. Abdul Kalam|real male indian tamil old science politics author:.6 veryold|Missile Man of India
Narendra Modi|real male indian alive old politics|Prime Minister
Ratan Tata|real male indian old business veryold|Industrialist
Albert Einstein|real male old science europe veryold|Physicist
Elon Musk|real male alive business science:.5 usa|Entrepreneur
Steve Jobs|real male old business usa science:.4 glasses|Apple founder
Michael Jackson|real male old music usa|King of Pop
Taylor Swift|real alive music usa|Pop star
Spider-Man|male superhero marvel comic usa mask|Marvel hero
Iron Man|male superhero marvel comic usa mask fly science:.6 business:.6|Marvel hero
Captain America|male superhero marvel comic usa mask:.3|Marvel hero
Thor|male superhero marvel comic fly magic:.5|Marvel hero
Hulk|male superhero marvel comic usa science:.5|Marvel hero
Black Panther|male superhero marvel comic mask|Marvel hero
Thanos|male marvel comic villain|Marvel villain
Batman|male superhero dc comic usa mask business:.5|DC hero
Superman|male superhero dc comic usa fly|DC hero
Wonder Woman|superhero dc comic fly:.6 usa:.4|DC hero
Joker|male dc comic villain usa|DC villain
Shaktimaan|male indian superhero fly|Indian superhero
Krrish|male indian bollywood superhero mask fly:.6|Bollywood superhero
Minnal Murali|male indian malayali superhero|Malayalam superhero
Mayavi|male indian malayali cartoon comic magic fly:.5|Balarama magician
Dasamoolam Damu|male indian malayali|Malayalam comedy icon
Baahubali|male indian telugu|Movie hero
Harry Potter|male magic europe child:.5 glasses|Wizard
Lord Voldemort|male magic europe villain|Dark wizard
Sherlock Holmes|male europe|Detective
Mandrake the Magician|male magic comic usa|Comic magician
Doraemon|cartoon japan animal:.5 fly:.5 cat|Robot cat
Nobita|male cartoon japan child glasses|Anime character
Shinchan|male cartoon japan child|Anime character
Naruto|male cartoon japan magic:.4 child:.3|Ninja
Goku|male cartoon japan fly superhero:.5|Saiyan warrior
Pikachu|cartoon japan animal|Pokémon
Chhota Bheem|male indian cartoon child|Cartoon hero
Mickey Mouse|male cartoon animal usa disney|Disney character
Tom|male cartoon animal usa cat|Tom & Jerry
Jerry|male cartoon animal usa|Tom & Jerry
SpongeBob|male cartoon usa animal:.7|Cartoon character
Elsa|cartoon magic usa:.5 disney|Disney princess
Mr. Bean|male europe cartoon:.3|Comedy character
Mowgli|male indian child cartoon:.6 disney:.5|The Jungle Book
`;
  const parse = line => {
    const [n, tags, sub] = line.split('|'), a = {};
    tags.split(' ').forEach(t => { const [k, v] = t.split(':'); a[k] = v ? +v : 1; });
    return { n, a, sub };
  };
  const LEARN_KEY = 'preeth-mind-learned';
  const learned = () => JSON.parse(localStorage.getItem(LEARN_KEY) || '[]');
  const DB = () => [...RAW.trim().split('\n').map(parse), ...learned().map(c => ({ ...c, learned: true }))];
  const val = (c, q) => q in c.a ? c.a[q] : c.learned ? .5 : (!c.a.real && (q === 'alive' || q === 'old')) ? .5 : 0;

  /* ---------- Engine ---------- */
  let chars, history, wrong, guesses, run = 0;
  const CANCEL = Symbol();
  function weights() {
    return chars.map(c => {
      if (wrong.has(c.n)) return 0;
      let w = 1;
      for (const { q, a } of history) if (a !== .5) w *= Math.max(.03, 1 - Math.abs(a - val(c, q)) * .97);
      return w;
    });
  }
  function ranked() {
    const w = weights(), sum = w.reduce((s, x) => s + x, 0) || 1;
    return chars.map((c, i) => ({ c, p: w[i] / sum })).sort((x, y) => y.p - x.p);
  }
  function bestQuestion(rank) {
    const asked = new Set(history.map(h => h.q));
    if (!asked.has('real')) return { q: 'real', score: 1 };
    const realMass = rank.reduce((s, { c, p }) => s + p * val(c, 'real'), 0);
    let best = null, score = -1;
    for (const q of Object.keys(Q)) {
      if (asked.has(q)) continue;
      const yes = rank.reduce((s, { c, p }) => s + p * val(c, q), 0);
      let sc = 1 - Math.abs(yes - .5) * 2 + Math.random() * .02;
      if (q === 'alive' || q === 'old' || q === 'veryold') sc *= realMass;
      if (sc > score) { score = sc; best = q; }
    }
    return { q: best, score };
  }

  /* ---------- UI ---------- */
  const stage = $('#stage'), orb = $('.orb', stage), bubble = $('.bubble', stage), count = $('.ak-count', stage),
        answers = $('.ak-answers', stage), foot = $('.ak-foot', stage), guessEl = $('.ak-guess', stage), bar = $('.meter i', stage);
  const wait = ms => { const id = run; return new Promise((r, j) => setTimeout(() => id === run ? r() : j(CANCEL), ms)); };
  async function say(text) {
    const id = run;
    bubble.innerHTML = '<span></span><i class="caret"></i>';
    const span = bubble.firstChild;
    for (const ch of text) {
      if (id !== run) throw CANCEL;
      span.textContent += ch;
      await new Promise(r => setTimeout(r, 24));
    }
  }
  function buttons(list, rows) {
    answers.innerHTML = '';
    return new Promise(res => {
      let k = 0;
      (rows || [list]).forEach(row => {
        const r = document.createElement('div'); r.className = 'row';
        row.forEach(([label, v, cls]) => {
          const b = document.createElement('button');
          b.textContent = label; b.className = cls || ''; b.style.animationDelay = `${k++ * .06}s`;
          b.onclick = e => { e.stopPropagation(); answers.innerHTML = ''; res(v); };
          r.append(b);
        });
        answers.append(r);
      });
    });
  }
  function setFoot(items) {
    foot.innerHTML = '';
    items.forEach(([label, fn]) => { const b = document.createElement('button'); b.textContent = label; b.onclick = fn; foot.append(b); });
  }
  const meter = p => bar.style.width = `${Math.round(Math.min(1, p) * 100)}%`;
  const burst = (n = 40) => { const r = orb.getBoundingClientRect(); magicBurst(r.left + r.width / 2, r.top + r.height / 2, n, 6); };
  async function think(ms = 700) { orb.classList.add('thinking'); await wait(ms); orb.classList.remove('thinking'); }

  const ANS = [[['Yes', 1, 'main'], ['No', 0, 'main']], [["Don't know", .5], ['Probably', .75], ['Probably not', .25]]];

  async function play() {
    while (true) {
      const rank = ranked(), top = rank[0], n = history.length;
      meter(top.p * 1.1);
      const { q, score } = bestQuestion(rank);
      const shouldGuess = (top.p > .8 && n >= 4) || n >= 20 || !q || score < .04;
      if (shouldGuess && top.p > 0) {
        if (await guess(top.c)) return win(top.c);
        wrong.add(top.c.n); guesses++;
        if (guesses >= 3 || history.length >= 25 || ranked()[0].p === 0) return lose();
        await say("Hmm… let me look deeper into your mind.");
        await think(900);
        continue;
      }
      if (!q) return lose();
      count.textContent = `Question ${n + 1}`;
      setFoot(n ? [['← Back', () => undo()]] : []);
      await say(Q[q]);
      const a = await buttons(null, ANS);
      history.push({ q, a });
      burst(8);
      await think(500);
    }
  }
  async function guess(c) {
    count.textContent = 'I can see it…';
    setFoot([]);
    await think(1300);
    meter(1);
    guessEl.innerHTML = `<div class="gcard"><div class="mono">${c.n[0]}</div><h3>${c.n}</h3>${c.sub ? `<p>${c.sub}</p>` : ''}</div>`;
    burst(70);
    await say('Is this who you were thinking of?');
    const ok = await buttons([['Yes!', true, 'main'], ['No', false, 'main']]);
    guessEl.innerHTML = '';
    return ok;
  }
  async function win(c) {
    orb.classList.add('win');
    guessEl.innerHTML = `<div class="gcard"><div class="mono">${c.n[0]}</div><h3>${c.n}</h3><p>Read in ${history.length} questions</p></div>`;
    [0, 300, 600, 900].forEach(d => setTimeout(() => magicBurst(innerWidth * (.2 + Math.random() * .6), innerHeight * (.2 + Math.random() * .5), 50, 7), d));
    count.textContent = 'Mind read ✦';
    await say('I knew it! Your mind is an open book. ✦');
    endButtons();
  }
  async function lose() {
    count.textContent = 'You beat me!';
    meter(0);
    await say("Incredible… you've beaten me! Who were you thinking of?");
    answers.innerHTML = '<form class="ak-form"><input placeholder="Type the name…" required maxlength="40" /><button>Teach me</button></form>';
    const form = $('form', answers), input = $('input', form);
    input.focus();
    form.onsubmit = async e => {
      e.preventDefault();
      const name = input.value.trim(); if (!name) return;
      const a = {}; history.forEach(h => a[h.q] = h.a);
      const list = learned().filter(c => c.n.toLowerCase() !== name.toLowerCase());
      list.push({ n: name, a, sub: 'Learned from a visitor' });
      localStorage.setItem(LEARN_KEY, JSON.stringify(list.slice(-50)));
      answers.innerHTML = '';
      await say(`${name}! I'll remember that next time.`);
      endButtons();
    };
  }
  function endButtons() {
    setFoot([]);
    buttons([['Play again', 'again', 'main'], ['Book a show', 'book']]).then(v => {
      if (v === 'again') return open();
      close(); $('#contact').scrollIntoView({ behavior: 'smooth' });
    });
  }
  function undo() {
    history.pop();
    run++;
    play().catch(e => { if (e !== CANCEL) console.error(e); });
  }

  async function intro() {
    count.textContent = '';
    await wait(700);
    await say("Hello, I'm Preeth. Think of a famous person or character…");
    await wait(300);
    const v = await buttons([["I've got someone in mind", 1, 'main']]);
    await say('Good. Now focus… and answer honestly.');
    await think(900);
    return play();
  }

  function open() {
    run++;
    chars = DB(); history = []; wrong = new Set(); guesses = 0;
    answers.innerHTML = ''; guessEl.innerHTML = ''; foot.innerHTML = ''; bubble.innerHTML = '';
    orb.classList.remove('win', 'thinking'); meter(0);
    document.body.classList.add('stage-open');
    stage.classList.add('open'); stage.setAttribute('aria-hidden', 'false');
    intro().catch(e => { if (e !== CANCEL) console.error(e); });
  }
  function close() {
    run++;
    stage.classList.remove('open'); stage.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('stage-open');
  }

  document.addEventListener('click', e => { const t = e.target.closest('[data-magic]'); if (t) { e.preventDefault(); open(); } });
  $('.close', stage).addEventListener('click', close);
  addEventListener('keydown', e => e.key === 'Escape' && stage.classList.contains('open') && close());
  addEventListener('load', () => setTimeout(() => $('#peek').classList.add('show'), 4500));
})();
