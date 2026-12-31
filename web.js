// GitHub edition only. Replaces the parts that need Claude with free browser features.
// To go back to the plain app, remove the <script src="web.js"> line from index.html.
{
/* Speech to text: the browser's own recogniser (Chrome, Edge, some Safari versions) */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const accent = () => { try { return localStorage.getItem('ew-listener') || 'en-IN'; } catch { return 'en-IN'; } };
function dictation() {
  let r = null, partial = () => {}, final = () => {}, state = () => {};
  return {
    onPartial: f => { partial = f; }, onFinal: f => { final = f; }, onState: f => { state = f; },
    start: () => new Promise((ok, no) => {
      const me = r = new SR(); me.lang = accent(); me.interimResults = true; me.continuous = false; let last = '', sent = false;
      me.onstart = () => ok();
      me.onresult = e => { last = [...e.results].map(x => x[0].transcript).join(' ').trim(); if (e.results[e.results.length - 1].isFinal) { if (!sent) { sent = true; final({ text: last }); } } else partial({ text: last }); };
      me.onerror = e => { no({ code: /not-allowed|service-not-allowed/.test(e.error) ? 'not_granted' : e.error }); };
      me.onend = () => { if (!sent && last) { sent = true; final({ text: last }); } if (r === me) r = null; no({ code: 'ended' }); state({ state: 'idle', reason: 'stopped' }); };
      try { me.start(); } catch { no({ code: 'busy' }); }
    }),
    stop: () => new Promise(done => { const me = r; if (!me) return done(); me.addEventListener('end', () => done()); setTimeout(done, 1500); me.stop(); })
  };
}
const d = SR ? dictation() : null;
window.claude = { use: async n => n === 'dictation' ? d : null };

/* Common mistakes: [pattern, correction, reason] */
const RULES = [
  [/\bdiscuss(ed|ing)? about\b/gi, 'discuss$1', 'Discuss does not need "about".'],
  [/\b(kindly |please )?do the needful\b/gi, 'please take care of this', 'Say exactly what you need. "Do the needful" confuses many people.'],
  [/\brevert back to me\b/gi, 'reply to me', 'Revert means go back to an old state. Use reply.'],
  [/\brevert( back)?\b(?= (by|on|soon|asap|today|tomorrow|with|at))/gi, 'reply', 'Revert means go back to an old state. Use reply.'],
  [/\brevert back\b/gi, 'reply', 'Revert means go back to an old state. Use reply.'],
  [/\bprepone\b/gi, 'bring forward', 'Prepone is not understood outside South Asia.'],
  [/\btoday morning\b/gi, 'this morning', 'We say this morning.'],
  [/\btoday evening\b/gi, 'this evening', 'We say this evening.'],
  [/\byesterday night\b/gi, 'last night', 'We say last night.'],
  [/\b(I am|I'm) having (a|an|some) (doubt|question|problem|idea|meeting request)\b/gi, 'I have $2 $3', 'Have for possession does not take -ing.'],
  [/\b(I am|I'm) (not )?(knowing|understanding|needing|wanting|believing)\b/gi, (m, a, n, v) => (n ? "I don't " : 'I ') + v.slice(0, -3).replace(/^believ$/, 'believe'), 'Know, need, want and understand do not take -ing.'],
  [/\bI have a doubt\b/gi, 'I have a question', 'Doubt means you do not believe something. Use question.'],
  [/\b(he|she|it) don't\b/gi, "$1 doesn't", 'He, she and it take doesn\'t.'],
  [/\b(feedback|information|advice|equipment|software|furniture)s\b/gi, '$1', 'This word has no plural form.'],
  [/\ban? (advice|information|feedback)\b/gi, 'some $1', 'This word cannot be counted. Use some.'],
  [/\bexplain me\b/gi, 'explain to me', 'Explain something to someone.'],
  [/\bsuggest me\b/gi, 'suggest', 'Suggest something to someone.'],
  [/\bcope up with\b/gi, 'cope with', 'Cope does not need "up".'],
  [/\breturn back\b/gi, 'return', 'Return already means go back.'],
  [/\brepeat again\b/gi, 'repeat', 'Repeat already means say again.'],
  [/\bout of station\b/gi, 'out of town', 'Out of station is not understood outside South Asia.'],
  [/\bpassed out (in|from)\b/gi, 'graduated $1', 'Passed out usually means fainted.'],
  [/\bif I will\b/gi, 'if I', 'No will straight after if.'],
  [/\bdidn't (went|came|got|did|had|saw|sent|gave|took|told|made)\b/gi, (m, v) => "didn't " + ({ went: 'go', came: 'come', got: 'get', did: 'do', had: 'have', saw: 'see', sent: 'send', gave: 'give', took: 'take', told: 'tell', made: 'make' })[v.toLowerCase()], 'After didn\'t, use the base verb.'],
  [/\bhave (went|came|did|saw|gave|took)\b/gi, (m, v) => 'have ' + ({ went: 'gone', came: 'come', did: 'done', saw: 'seen', gave: 'given', took: 'taken' })[v.toLowerCase()], 'After have, use the third form of the verb.'],
  [/\bhave (sent|finished|completed|done|called|told|given|submitted|joined)\b(?=[^.?!]*\b(yesterday|last (week|month|year|night|monday|tuesday|wednesday|thursday|friday)|ago)\b)/gi, (m, v) => ({ done: 'did', given: 'gave' })[v.toLowerCase()] || v, 'A finished time such as yesterday needs the past simple.'],
  [/\b(?:I am|I'm) (working|living|waiting|using|doing|handling|studying)\b(?=[^.?!]*\bsince\b)/gi, 'I have been $1', 'For something that started in the past and continues, use have been + -ing.'],
  [/\bsince (one|two|three|four|five|six|seven|eight|nine|ten|\d+|many|several) (hours?|days?|weeks?|months?|years?)\b/gi, 'for $1 $2', 'Use for with a length of time.'],
  [/\bmyself (?=[A-Z][a-z]+\b(?! ))/g, "I'm ", 'Introduce yourself with I\'m.'],
  [/\bmyself is\b/gi, 'I am', 'Introduce yourself with I am.'],
  [/\bone of the (issue|problem|reason|client|member|thing|team|task|friend)\b(?!s)/gi, 'one of the $1s', 'After one of the, use a plural.']
];
function check(text) {
  let out = text; const why = [];
  for (const [p, to, w] of RULES) { const n = out.replace(p, (...a) => { const m = a[0], r = typeof to === 'function' ? to(...a) : m.replace(new RegExp(p.source.replace(/\(\?[=!][^)]*\)+$/, ''), p.flags.replace('g', '')), to); return /^[A-Z]/.test(m) ? r[0].toUpperCase() + r.slice(1) : r; }); if (n !== out) { out = n; if (!why.includes(w)) why.push(w); } }
  return { out, why };
}

/* Role-play without AI: a fixed list of follow-up questions for each scene, in the same order as SCENES */
const NEXT = [
  ['Thanks. Is anything blocking you?', 'Who could help you with that?', 'When do you expect to finish?', 'Great. Anything else the team should know?'],
  ['I see. What caused the delay?', 'How will this affect the client?', 'What is your new date, and how sure are you?', 'What will you do differently next time?'],
  ['But testing takes three more days. Is it really worth it?', 'What could go wrong if we skip it?', 'Is there a smaller version of testing we could do?', 'Fair enough. How should we explain this to the manager?'],
  ['Good to hear. What are the main risks?', 'Will the cost stay the same?', 'What do you need from our side?', 'Could you summarise the next steps for me?'],
  ['Thank you. What achievement are you most proud of?', 'Tell me about a difficult situation at work. What did you do?', 'What is one skill you are improving now?', 'Why do you want this job?', 'Do you have any questions for me?'],
  ['What have you done this year that went beyond your role?', 'Can you give me a number or a clear result?', 'What increase did you have in mind?', 'The budget is tight. What else would be valuable to you?', 'When would you like us to review this again?'],
  ['Oh nice! What do you enjoy most here?', 'Where is a good place to have lunch around here?', 'What do you like doing at the weekend?', 'It was lovely to meet you. Shall we have coffee sometime?'],
  ['Interesting. What evidence supports that?', 'What happens if we do nothing?', 'How much will it cost?', 'What is the biggest risk in your plan?', 'If we remember one thing, what should it be?']
];
window.EW_WEB = {
  async talk(chat, scene) {
    const mine = chat.filter(m => m.r === 'me'), text = mine.at(-1).t, { out, why } = check(text), list = NEXT[scene];
    let tip = why.slice(0, 2).join(' '), better = out !== text ? out : '';
    if (!better && text.split(/\s+/).length < 5) { better = 'Try a fuller answer: one point and one reason.'; tip = 'Use "because" to join them.'; }
    await new Promise(r => setTimeout(r, 400));
    return { reply: list[mine.length - 1] || "That's all from me. Well done! Press Start again and try to answer without the starter line.", better, tip };
  },
  polish(t) { const { out, why } = check(t); return { polite: out, why: why.join(' ') || 'No common mistakes found. This basic check knows about 30 typical errors, so it can miss others.' }; },
  async explain(word) {
    const w = word.trim().toLowerCase(), known = WORDS.find(x => x.w.toLowerCase() === w); if (known) return { m: known.m, e: known.e };
    const get = async x => { const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(x)); if (r.status === 429) throw { code: 'rate_limited' }; return r.ok ? r.json() : null; };
    const j = await get(w); if (!j) throw { code: 'not_found' };
    const defs = j.flatMap(x => x.meanings || []).flatMap(m => m.definitions || []), best = defs.find(x => x.example) || defs[0]; if (!best) throw { code: 'not_found' };
    return { m: String(defs[0].definition).replace(/\.$/, ''), e: defs[0].example || '' };
  }
};

/* Wording and settings that differ from the Claude version */
const q = s => document.querySelector(s);
q('#talk .lead').textContent = 'Answer the questions aloud or by typing. The partner follows a script and points out about 30 common mistakes.';
q('#polish').textContent = 'Check it'; q('#rough').closest('div').querySelector('h3').textContent = 'Check my sentence for common mistakes';
const v = q('#voice'), fill = () => { const list = speechSynthesis.getVoices().filter(x => x.lang.startsWith('en')), keep = v.value || (() => { try { return JSON.parse(localStorage.getItem('ew-state'))?.set?.voice || ''; } catch { return ''; } })(); v.replaceChildren(new Option('Best available', ''), ...list.map(x => new Option(`${x.name} (${x.lang})`, x.name))); v.value = keep; if (v.selectedIndex < 0) v.value = ''; };
if (window.speechSynthesis) { fill(); speechSynthesis.addEventListener?.('voiceschanged', fill); }
const l = document.createElement('div'); l.innerHTML = '<label class="small" for="listener" style="display:block;margin-top:12px">Who should understand you ("Say it" listener)</label><select id="listener"><option value="en-IN">Indian English listener</option><option value="en-GB">British English listener</option><option value="en-US">American English listener</option></select>'; v.after(l);
q('#listener').value = accent(); q('#listener').onchange = e => { try { localStorage.setItem('ew-listener', e.target.value); } catch {} };
}
