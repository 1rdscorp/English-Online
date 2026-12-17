/*
 * VERB LAB DATA — American English verb forms and a small conjugation engine.
 *
 * Irregular verbs: 'base|past|past participle|meaning|note'
 *   Use "/" for two accepted forms, e.g. 'was/were'. The FIRST form is the American default.
 * Regular verbs: just the base form. Spelling rules (stopped, studied, traveling…) are automatic;
 *   put unusual American spellings in SPELLING below.
 */
window.EO = window.EO || {};

EO.verbs = (function () {
  const IRREGULAR = [
    'be|was/were|been|exist; describe someone or something',
    'become|became|become|start to be',
    'begin|began|begun|start',
    'bite|bit|bitten|cut with your teeth',
    'blow|blew|blown|push air out of your mouth',
    'break|broke|broken|separate into pieces',
    'bring|brought|brought|carry something here',
    'build|built|built|make a house, wall, etc.',
    'burn|burned/burnt|burned/burnt|be on fire; hurt with heat|🇺🇸 burned is usual in the U.S.',
    'buy|bought|bought|pay money for something',
    'catch|caught|caught|take something that is moving',
    'choose|chose|chosen|pick one',
    'come|came|come|move toward here',
    'cost|cost|cost|have a price',
    'cut|cut|cut|divide with a knife or scissors',
    'dive|dove/dived|dived|jump into water head first|🇺🇸 dove is common in the U.S.',
    'do|did|done|perform an action',
    'draw|drew|drawn|make a picture with a pencil',
    'dream|dreamed/dreamt|dreamed/dreamt|see pictures while you sleep|🇺🇸 dreamed is usual in the U.S.',
    'drink|drank|drunk|take liquid into your mouth',
    'drive|drove|driven|control a car',
    'eat|ate|eaten|have food',
    'fall|fell|fallen|go down suddenly',
    'feel|felt|felt|have an emotion or a touch',
    'fight|fought|fought|argue or hit',
    'find|found|found|discover something you looked for',
    'fit|fit/fitted|fit/fitted|be the right size|🇺🇸 fit is usual in the U.S.',
    'fly|flew|flown|move through the air',
    'forget|forgot|forgotten/forgot|not remember',
    'forgive|forgave|forgiven|stop being angry with someone',
    'freeze|froze|frozen|become ice',
    'get|got|gotten/got|receive; become; arrive|🇺🇸 gotten is American (British: got)',
    'give|gave|given|hand something to someone',
    'go|went|gone|move to another place',
    'grow|grew|grown|become bigger',
    'hang|hung|hung|put something on a hook',
    'have|had|had|own; eat; experience',
    'hear|heard|heard|notice a sound',
    'hide|hid|hidden|put where no one can see',
    'hit|hit|hit|touch hard',
    'hold|held|held|have in your hands',
    'hurt|hurt|hurt|cause pain',
    'keep|kept|kept|continue to have',
    'know|knew|known|have information',
    'lay|laid|laid|put something down flat',
    'lead|led|led|show the way; be in charge',
    'learn|learned/learnt|learned/learnt|get knowledge|🇺🇸 learned is usual in the U.S.',
    'leave|left|left|go away from',
    'lend|lent|lent|give something for a short time',
    'let|let|let|allow',
    'lie|lay|lain|rest flat on a bed (lie → lied → lied = say something untrue)',
    'lose|lost|lost|not find; not win',
    'make|made|made|create',
    'mean|meant|meant|have a meaning; intend',
    'meet|met|met|see someone, often for the first time',
    'pay|paid|paid|give money',
    'prove|proved|proven/proved|show something is true|🇺🇸 proven is common in the U.S.',
    'put|put|put|place something',
    'quit|quit|quit|stop doing; leave a job',
    'read|read|read|look at words and understand|Past and participle are said “red”.',
    'ride|rode|ridden|sit on a bike or horse and travel',
    'ring|rang|rung|make a bell sound',
    'rise|rose|risen|go up',
    'run|ran|run|move fast on your feet',
    'say|said|said|speak words',
    'see|saw|seen|notice with your eyes',
    'sell|sold|sold|give for money',
    'send|sent|sent|make something go to someone',
    'set|set|set|put; arrange',
    'shake|shook|shaken|move quickly up and down',
    'shine|shone/shined|shone/shined|give light|🇺🇸 shined is also used, especially for “polish”',
    'shoot|shot|shot|fire a gun; take a photo',
    'show|showed|shown|let someone see',
    'shut|shut|shut|close',
    'sing|sang|sung|make music with your voice',
    'sink|sank|sunk|go down under water',
    'sit|sat|sat|be on a chair',
    'sleep|slept|slept|rest at night',
    'speak|spoke|spoken|say words; talk',
    'spell|spelled/spelt|spelled/spelt|say or write the letters of a word|🇺🇸 spelled is usual in the U.S.',
    'spend|spent|spent|use money or time',
    'stand|stood|stood|be on your feet',
    'steal|stole|stolen|take without permission',
    'stick|stuck|stuck|attach with glue',
    'sting|stung|stung|hurt with a small sharp point (bees!)',
    'swim|swam|swum|move through water',
    'take|took|taken|get and carry; use',
    'teach|taught|taught|help someone learn',
    'tear|tore|torn|pull apart (rhymes with “hair”)',
    'tell|told|told|give information to someone',
    'think|thought|thought|use your mind',
    'throw|threw|thrown|send through the air with your hand',
    'understand|understood|understood|know the meaning',
    'wake|woke|woken|stop sleeping',
    'wear|wore|worn|have clothes on your body',
    'win|won|won|be first in a game',
    'write|wrote|written|put words on paper'
  ];

  const REGULAR = ['ask', 'arrive', 'call', 'cancel', 'carry', 'change', 'clean', 'close', 'cook', 'decide', 'enjoy', 'finish',
    'happen', 'help', 'hope', 'like', 'listen', 'live', 'look', 'love', 'move', 'need', 'offer', 'open', 'plan', 'play',
    'practice', 'prefer', 'start', 'stop', 'study', 'talk', 'travel', 'try', 'use', 'visit', 'wait', 'walk', 'want', 'watch', 'work'];

  const REG_MEANING = {
    ask: 'say a question', arrive: 'come to a place', call: 'phone; say a name', cancel: 'stop a plan', carry: 'hold and take',
    change: 'make different', clean: 'remove dirt', close: 'shut', cook: 'make food', decide: 'choose', enjoy: 'like doing',
    finish: 'end', happen: 'take place', help: 'make easier for someone', hope: 'want something to be true', like: 'enjoy',
    listen: 'pay attention to sound', live: 'have your home', look: 'use your eyes', love: 'like very much', move: 'change place',
    need: 'must have', offer: 'ask if someone wants', open: 'not close', plan: 'decide what to do', play: 'have fun; do a sport',
    practice: 'do again to get better', prefer: 'like more', start: 'begin', stop: 'not continue', study: 'learn',
    talk: 'speak', travel: 'go to other places', try: 'make an effort', use: 'do something with', visit: 'go to see',
    wait: 'stay until something happens', walk: 'move on your feet', want: 'wish to have', watch: 'look at for a time', work: 'do a job'
  };

  /* American spellings that the rules can't guess */
  const SPELLING = {
    travel: { past: 'traveled', ing: 'traveling', note: '🇺🇸 one “l”: traveled, traveling (British: travelled)' },
    cancel: { past: 'canceled', ing: 'canceling', note: '🇺🇸 one “l”: canceled (British: cancelled)' },
    prefer: { past: 'preferred', ing: 'preferring' },
    practice: { note: '🇺🇸 “practice” is the verb and the noun (British verb: practise)' },
    begin: { ing: 'beginning' }, forget: { ing: 'forgetting' }, quit: { ing: 'quitting' }, be: { ing: 'being' }
  };

  const vowel = c => 'aeiou'.includes(c);
  const syllables = w => (w.match(/[aeiouy]+/g) || []).length;
  const cvc = w => w.length >= 3 && !vowel(w[w.length - 1]) && !'wxy'.includes(w[w.length - 1]) &&
    vowel(w[w.length - 2]) && !vowel(w[w.length - 3]) && syllables(w) === 1;

  function ingForm(b) {
    if (SPELLING[b] && SPELLING[b].ing) return SPELLING[b].ing;
    if (b.endsWith('ie')) return b.slice(0, -2) + 'ying';
    if (b.endsWith('e') && !b.endsWith('ee') && b !== 'be') return b.slice(0, -1) + 'ing';
    if (cvc(b)) return b + b[b.length - 1] + 'ing';
    return b + 'ing';
  }
  function thirdPerson(b) {
    const special = { be: 'is', have: 'has', do: 'does', go: 'goes' };
    if (special[b]) return special[b];
    if (/(s|sh|ch|x|z|o)$/.test(b)) return b + 'es';
    if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ies';
    return b + 's';
  }
  function regularPast(b) {
    if (SPELLING[b] && SPELLING[b].past) return SPELLING[b].past;
    if (b.endsWith('e')) return b + 'd';
    if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
    if (cvc(b)) return b + b[b.length - 1] + 'ed';
    return b + 'ed';
  }

  const list = IRREGULAR.map(row => {
    const [base, past, pp, meaning, note] = row.split('|');
    return { base, past: past.split('/'), pp: pp.split('/'), meaning, note: note || '', irregular: true };
  }).concat(REGULAR.map(base => {
    const p = regularPast(base);
    return { base, past: [p], pp: [p], meaning: REG_MEANING[base] || '', note: (SPELLING[base] && SPELLING[base].note) || '', irregular: false };
  })).sort((a, b) => a.base.localeCompare(b.base));
  list.forEach(v => { v.ing = ingForm(v.base); v.s = thirdPerson(v.base); });

  const find = base => list.find(v => v.base === base);

  /* ---------------- conjugation ---------------- */
  const PEOPLE = [
    { p: 'I', third: false, be: 'am', beNeg: '’m not', wasWere: 'was' },
    { p: 'you', third: false, be: 'are', beNeg: ' aren’t', wasWere: 'were' },
    { p: 'he / she / it', third: true, be: 'is', beNeg: ' isn’t', wasWere: 'was' },
    { p: 'we', third: false, be: 'are', beNeg: ' aren’t', wasWere: 'were' },
    { p: 'they', third: false, be: 'are', beNeg: ' aren’t', wasWere: 'were' }
  ];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* mode: 'pos' | 'neg' | 'q'.  Returns [{ name, use, rows: [text] }] */
  function conjugate(v, mode) {
    const b = v.base, past = v.past[0], pp = v.pp[0], ing = v.ing, isBe = b === 'be';
    const T = [];
    const add = (name, use, fn) => T.push({ name, use, rows: PEOPLE.map(P => fn(P)) });
    const S = P => P.p;
    // present simple
    add('Present simple', 'habits, facts', P => {
      if (isBe) return mode === 'pos' ? `${S(P)} ${P.be}` : mode === 'neg' ? `${S(P)}${P.beNeg}` : `${cap(P.be)} ${S(P)}?`;
      const verb = P.third ? v.s : b;
      if (mode === 'pos') return `${S(P)} ${verb}`;
      if (mode === 'neg') return `${S(P)} ${P.third ? 'doesn’t' : 'don’t'} ${b}`;
      return `${P.third ? 'Does' : 'Do'} ${S(P)} ${b}?`;
    });
    add('Present continuous', 'happening now; future plans', P =>
      mode === 'pos' ? `${S(P)} ${P.be} ${ing}` : mode === 'neg' ? `${S(P)}${P.beNeg} ${ing}` : `${cap(P.be)} ${S(P)} ${ing}?`);
    add('Past simple', 'finished past actions', P => {
      if (isBe) return mode === 'pos' ? `${S(P)} ${P.wasWere}` : mode === 'neg' ? `${S(P)} ${P.wasWere}n’t` : `${cap(P.wasWere)} ${S(P)}?`;
      if (mode === 'pos') return `${S(P)} ${past}`;
      if (mode === 'neg') return `${S(P)} didn’t ${b}`;
      return `Did ${S(P)} ${b}?`;
    });
    add('Past continuous', 'in progress in the past', P =>
      mode === 'pos' ? `${S(P)} ${P.wasWere} ${ing}` : mode === 'neg' ? `${S(P)} ${P.wasWere}n’t ${ing}` : `${cap(P.wasWere)} ${S(P)} ${ing}?`);
    add('Present perfect', 'experience; past → now', P => {
      const h = P.third ? 'has' : 'have';
      return mode === 'pos' ? `${S(P)} ${h} ${pp}` : mode === 'neg' ? `${S(P)} ${h}n’t ${pp}` : `${cap(h)} ${S(P)} ${pp}?`;
    });
    add('Past perfect', 'before another past action', P =>
      mode === 'pos' ? `${S(P)} had ${pp}` : mode === 'neg' ? `${S(P)} hadn’t ${pp}` : `Had ${S(P)} ${pp}?`);
    add('Future: will', 'predictions, promises, decisions', P =>
      mode === 'pos' ? `${S(P)} will ${b}` : mode === 'neg' ? `${S(P)} won’t ${b}` : `Will ${S(P)} ${b}?`);
    add('Future: going to', 'plans, evidence', P =>
      mode === 'pos' ? `${S(P)} ${P.be} going to ${b}` : mode === 'neg' ? `${S(P)}${P.beNeg} going to ${b}` : `${cap(P.be)} ${S(P)} going to ${b}?`);
    add('Conditional: would', 'imaginary situations', P =>
      mode === 'pos' ? `${S(P)} would ${b}` : mode === 'neg' ? `${S(P)} wouldn’t ${b}` : `Would ${S(P)} ${b}?`);
    return T;
  }

  return { list, find, conjugate, regularPast, ingForm, thirdPerson, irregular: list.filter(v => v.irregular) };
})();
