/* 11-12.js — robust quill writing that follows caret marker
   - uses your HTML and CSS unchanged
   - uses WebAudio for short roll + scratch sounds (no external audio required)
*/

(() => {
  // DOM elements (guarded)
  const openBtn = document.getElementById('openBtn');
  const intro = document.getElementById('intro');
  const scroll = document.getElementById('scroll');
  const body = document.getElementById('body');
  const marker = document.getElementById('marker');
  const quill = document.getElementById('quill');
  const finishBtn = document.getElementById('finishBtn');
  const closeBtn = document.getElementById('closeBtn');
  const header = document.getElementById('header');
  const parchment = document.getElementById('parchment');

  // Example message (editable later in JS or directly in HTML header)
  const message = `[ Hi My By, My Baby, Fiancéekooo, Fiancée, My March 08,


So toughhhhh🥺🙌

{ ( Happy Anniversary By, Happy 365². )









Fiancéekooo?? This is My first and last drama q for this yr of 2yrs po. huhu so pleaseee.

{ { (e)

I'm super joyful and thankful for this long, tough run we had. I'm happy, despite the ups and downs we've had. We still manage to hold, understand, and fix together. 

I just want to say fiancéekooo, thank you so muchhhh🥺❤️. That you kept your oath promises as well. That I made, for the better and the bond for us. 
Whatever happens, we'll be okay or we're going to fix it at the end together, especially before the 11&12th of the month hit. }

{ (t)

Salamat sa pag-aalaga sa'ken, Kay Lia, at nung dumating si Lily. Salamat sa pag-aalaga sa aming tatlo at pagluto ng masarap na ulam, mahigpit na yakap at mainit na pagmamahal sa amin. Salamat po na sinisigurado mong busog tiyan at puso namin lalo na aq na Kasama ka/yo.

Salamat po sa suporta,  pagalaga, at pagmamahal mo sa'ken by. Kahit na madalas o matimbang yung away o Hindi pagkakaintindihan pag matagal na naman Tayo nawalay/ o nalayo sa isat-isa. 

Salamat sa 2 taon by, salamat po sa pagintindi nung mga panahon na lugmok, walang-wala, developing ( Bata magisip, Hindi pa gano'n ka ahead ), lalo na immaturity q. Salamat sa pagtiwala/ pagtitiwala na kaya q, at kaya pa " late game".

Maraming salamat sa lahat lahat Fiancéekooo 🍒 }

At higit sa lahat By. }

Patawad, pasensya, paumanhin.

Patawad kase sinaktan q yung taong pinaghirapan kong suyuin, kunin, at pagkatiwalaan aq.
Patawad kase sinaktan q Yung taong hiniling q sa panginoon na sana may taong dumating para suportahan aq sa lahat ng bagay, tulungan, alagaan, iintindihin, at mahalin aq.

Patawad kase nasaktan q Yung taong nandiyan nung Wala aq.
Nasaktan q yung taong minahal aq.
sinaktan q Yung taong willing mag sacrifice at mag loose ng ibang bagay para sa akin.

patawad nabigo kita.
patawad kase Wala aq ngayon 
patawad kase sa kabila ng mga nagawa q nandiyan ka para pag bigyan, pagkatiwalaan, suportahan, at mahalin aq. Salamat na Hanggang ngayon Kasama parin kita at nagtitiwala ka. p

Patawad sa lahat lahat Fiancéekooo 😭
patawad sa trauma, scars, lamat, sleepless days and nights dahil sa katangahan q na iniisip q lang Sarili ko. 

patawad naging makasarili aq, patawad nagkasakit ka noon at nangayayat si Lia dahil sa akin. patawarin mo'ko, By🥺

Patawad sa sobrang Malala Kong nagawa sa'yo last yr,

Pasensya By dahil immature, at napanghinaan aq, patawad kase nangulila aq sa atensyon mo, patawad kase hinanap q atensyon mo na Hindi sapat o Hindi mo nabibigay nagawa q yun.

Patawad kase nasakal/ sinakal kita, patawad sa nagawa mong pagmura sa'yo. 
Patawad kase Hindi q na control Galit q dahil sa mga masasakit mong salita.

 patawad kase minura kita at Hindi q na control Sarili q sa kabila ng nagawa q sa'yo pagtataksil. Patawad🙁🥺

patawad kase kahit willing ka patawarin aq agad aminin q lang Lalo na habang dinaan mo'ko sa simbahan ng quiapo ngunit Hindi q ginawa. 
patawad kung umabot pa sa Huli na hirap kana pagkatiwalaan at mahalin aq.

Sa kabila ng nagawa q Fiancée, sobrang nagpapasalamat aq.

salamat sa lahat lahat by🙁 salamat.

Ngayon habang Wala aq trabaho naiintindihan q na ng lubos at gusto lahat ng sinabe mo sa'ken.

na Ikaw lang nandiyan,Wala ng iba, na maiintindihan mo Yung Buhay at kung sino Yung nandiyan pag dumaan na naman aq sa downfall ko.

Salamat dahil naiintindihan q na, na kahit gaano aq katalino, kagaling, kabilis mag memorya, useless lahat ng " photographic and long term memory q" kung Hindi q pagiisipan action q, Wala magagawa Yung galing ng utak q kung Hindi q kaya maging practical Lalo na sa galaw ng Mundo, 

Hindi aq aangat hanggat de q kaya pahalagahan yung Anong meron aq at Yung kung Anong meron lang aq. 

Walang magagawa Yung yabang na ginagawa q, Lalo na sa taong totoo at Lalo na kung hiniling at binigay sa'ken.

Naiintindihan q na lagi mo sinasabi na aq Yung lalaki ,aq yung iintindi, na aq dapat mag control, Hindi lang sa relasyon, kundi sa Sarili at Buhay.

Marami po aq na realize by, nung muntik kana umalis ng tuluyan, sabayan pa pagbagsak at problema. 

Mas gusto q higitan pagiging matapang, malakas, at matikas mo. tuwing nag kkwento ka Lalo na this past week's/ months. " greatest soldier na nga'ko masyado by e " 

Sorry if you feel, the only thing I could do is to cheer you up during this time of mine, during my downfall. sorry if you feel words lang nagagawa q to the point flowery words na sa'yo.

sorry kung months Ikaw naglalabas, Lalo na ngayon na anniversary natin, patawad by, sobrang nahihiya aq .😭
Hindi aq makagalaw kase bukod sa may problema ka, may Sarili ka problema at Buhay na iniisip, Wala aq magawa, meron man Hindi q alam kailan at pa'no q sasabihin sa'yo.

kaya gusto q lagi na Kasama kita Kasi ayaw q na ma feel mo burden den aq sa'yo, na Wala aq magawa o tulungan ka. sorry kung Hindi kita matulungan financially fiancée 🙁

Marami po aq na realize tulad ng sinabe mo na kapag bumagsak aq maiintindihan q Lalo lahat.

Habang Wala aq , Marami aq matutunan at gusto itama na, gusto q ulit mag pakitang gilas sa'yo na Hindi na puro yabang at pagiging Bata this time by,pero Hindi q alam pa'no. 

Gusto q sana sa new chapter makagalaw na aq.

Hindi q kase alam simula nakilala kita sa'yo na po naikot e, takot aq na mawala ka simula nung magkasama na Tayo from ups na meron at sobrang Dami to Wala na naghahanal ng work. 

Gusto q Sabihin by na sana pagkatiwalaan mo po ulit aq, shame, obnoxious shit, or audacity on me to say, na 4-5 times mo na'ko pinagbigyan. twice nung sa cavite Tayo 2 days may pasok na sa alorica then boom. 3rd sa cod, 4th nung nov 1. 5th Yung sa sakal at mura.
pero. thank you kahit papaano po pinagkakatiwalaan mo'ko kahit katiting.

Super thank you fiancéekooo , for all❤️ 
and
Sorry for everything :<<

I have nothing to offer for this anniversary a physical gift.

but I'm sincerely genuine offering my self, my life, my soul, heart and mind. 
The only thing I could give, offer  and seek is my trash I made that already paid and suffered. been isolated and enhancing myself. 

Aside from it by is the one I made, I unlocked those skills by myself, you told me bpo is the high paying job. yuh, our tax deduction "50-75k annually is Filipino's salary " we fed Crocs and bought them lavish bags, things, and luxurious cars.

anyways, I want to hit a chance of those skills I acquired, I don't know how since the demand here in pH is too low, and I need to get 4 certificates atleast. Honestly, not being cocky but I'd rather solve endless math than doing this code. so much entry and bugs and errors, I could do 1v1 all of the 7 commander of hell, I'll sparring with sloth since I am too 🤣

Ahm, can I Court you again my 2yrs partner Baby?, can you take me in your journey again?

Thank you for the trust, and love despite the shitty I've done. sorry kung mahaba, first and last drama na po.

I couldn't have a chance to collect the tears. I'd would definitely do it if I had. but the tears of mine got a taste, like pocari sweat water.

" I call you warren, by your real name not to remind you, you are warren not karren. but for you to feel you, I love warren so much. he kept loving and accepting me despite of the shit I did . we exchange tears, suffering, and love that night.
11-11-2023 --- 11-12-2023 at 3:48am at staycation near ugbo Manila❤️" 

Thank You God You gave me Warren Francisco. Romero.

Sorry kung nasaktan q Yung anak at yung taong binigay mo. 
Sorry and thank you again for everything By.






Mahal na Mahal na Mahal Kita  Fiancée.
Happy 11.12, Happy Anniversary By 🍒












I Love You Karren Franz🍒🍟







Mahal na Mahal Kita Karren Franz🍒🍟










I Love You Warren❤️🍒








Mahal na Mahal Kita Warren❤️🍒`;

  // state
  let writeInterval = null;
  let idx = 0;
  let audioCtx = null;
  let rollGain = null;
  let scratchGain = null;

  // ensure initial visuals
  if (scroll) scroll.classList.add('closed');
  if (quill) quill.style.display = 'none';
  if (finishBtn) finishBtn.style.display = 'none';
  if (header) {
    header.contentEditable = 'false'; // keep read-only on page as requested
  }

  // --- WebAudio helper: short roll sound + scratch
  function initAudio() {
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    rollGain = audioCtx.createGain(); rollGain.gain.value = 0; rollGain.connect(audioCtx.destination);
    scratchGain = audioCtx.createGain(); scratchGain.gain.value = 0; scratchGain.connect(audioCtx.destination);
  }

  function playRoll() {
    if (!audioCtx) return;
    const duration = 0.8;
    const bufSize = Math.max(256, Math.floor(audioCtx.sampleRate * duration));
    const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const t = i / bufSize;
      const env = Math.max(0, 1 - t * 1.6);
      data[i] = (Math.random() * 2 - 1) * 0.6 * env;
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const filter = audioCtx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 3000;
    src.connect(filter); filter.connect(rollGain);
    const now = audioCtx.currentTime;
    rollGain.gain.cancelScheduledValues(now);
    rollGain.gain.setValueAtTime(0.0001, now);
    rollGain.gain.linearRampToValueAtTime(0.15, now + 0.02);
    rollGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    filter.frequency.setValueAtTime(3500, now);
    filter.frequency.exponentialRampToValueAtTime(700, now + duration * 0.98);
    src.start(now); src.stop(now + duration + 0.02);
    src.onended = () => { try { filter.disconnect(); src.disconnect(); } catch (e) {} };
  }

  function playScratch() {
    if (!audioCtx) return;
    const len = 0.04;
    const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * len), audioCtx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.22 * (1 - i / d.length);
    const src = audioCtx.createBufferSource(); src.buffer = buf;
    const hp = audioCtx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1100;
    src.connect(hp); hp.connect(scratchGain);
    const now = audioCtx.currentTime;
    scratchGain.gain.cancelScheduledValues(now);
    scratchGain.gain.setValueAtTime(0.0001, now);
    scratchGain.gain.linearRampToValueAtTime(0.06, now + 0.001);
    scratchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    src.start(now); src.stop(now + len + 0.01);
    src.onended = () => { try { src.disconnect(); hp.disconnect(); } catch (e) {} };
  }

  function stopAudio(fadeMs = 300) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    if (rollGain) { rollGain.gain.cancelScheduledValues(now); rollGain.gain.linearRampToValueAtTime(0.0001, now + fadeMs / 1000); }
    if (scratchGain) { scratchGain.gain.cancelScheduledValues(now); scratchGain.gain.linearRampToValueAtTime(0.0001, now + fadeMs / 1000); }
    setTimeout(() => { try { audioCtx.close(); } catch (e) {} audioCtx = null; rollGain = null; scratchGain = null; }, fadeMs + 120);
  }

  // append zero-width + marker then return marker rect relative to body
  function appendZWAndMarker() {
    if (!body || !marker) return null;
    // remove old marker if any
    if (marker.parentNode) marker.parentNode.removeChild(marker);
    // create and append zw
    const zw = document.createTextNode('\u200b');
    body.appendChild(zw);
    body.appendChild(marker);
    // get marker rect
    const mRect = marker.getBoundingClientRect();
    const bRect = body.getBoundingClientRect();
    return { mRect, bRect, zw };
  }

  // position quill smoothly onto marker (quill pivot offsets tuned to CSS nib)
  function positionQuill(mRect, bRect) {
    if (!quill) return;
    // compute coordinates within body element
    let x = mRect.left - bRect.left - 12; // nib offset
    let y = mRect.top - bRect.top - 18;
    // clamp
    x = Math.max(6, Math.min(body.clientWidth - 40, x));
    y = Math.max(6, Math.min(body.clientHeight - 10, y));
    // set via transformable properties (CSS has transitions)
    quill.style.left = `${x}px`;
    quill.style.top = `${y}px`;
    quill.style.display = 'block';
    // matte realistic look → no glowing animation
    quill.style.opacity = '1';
    // small rotation jitter for natural movement
    const jitter = (Math.sin(Date.now() / 300) * 3) - 10;
    quill.style.transform = `rotate(${jitter.toFixed(2)}deg)`;
  }

  // start automatic typing
  function startTrail() {
    if (!body) return;
    // prepare audio
    try { initAudio(); } catch (e) { console.warn('Audio init failed', e); }
    // reset
    idx = 0;
    body.textContent = '';
    if (quill) quill.style.display = 'block';
    if (finishBtn) finishBtn.style.display = 'inline-block';
    if (header) header.contentEditable = 'false'; // read-only on page

    // small roll sound
    playRoll();

    const speed = 45; // ms per char (tweakable)
    writeInterval = setInterval(() => {
      if (idx >= message.length) {
        clearInterval(writeInterval);
        writeInterval = null;
        finalize();
        return;
      }
      // append character
      const ch = message[idx];
      body.appendChild(document.createTextNode(ch));
      idx++;

      // append zw + marker and measure
      const res = appendZWAndMarker();
      if (res) {
        positionQuill(res.mRect, res.bRect);
        // remove zw to avoid littering
        try { if (res.zw && res.zw.parentNode) res.zw.parentNode.removeChild(res.zw); } catch (e) {}
      } else {
        // fallback position if needed
        try {
          quill.style.left = '8px';
          quill.style.top = `${Math.max(8, body.clientHeight - 36)}px`;
          quill.style.display = 'block';
        } catch (e) {}
      }

      // scroll parchment to bottom to show progress
      requestAnimationFrame(() => { if (parchment) parchment.scrollTop = parchment.scrollHeight; });

      // occasional scratch sound
      if (idx % 3 === 0) {
        try { playScratch(); } catch (e) { /* ignore */ }
      }
    }, speed);
  }

  // finalize after writing ends or finish pressed
  function finalize() {
    // remove marker safely
    try { if (marker.parentNode) marker.parentNode.removeChild(marker); } catch (e) {}
    if (quill) quill.style.display = 'none';
    if (finishBtn) finishBtn.style.display = 'none';
    // header remains read-only (you asked to edit in source)
    if (header) header.contentEditable = 'false';
    // stop audio after a tiny fade
    stopAudio(200);
  }

  // open button action
  if (openBtn) {
    openBtn.addEventListener('click', () => {
      try { initAudio(); } catch (e) {}
      if (intro) intro.style.display = 'none';
      if (scroll) { scroll.classList.remove('closed'); scroll.classList.add('open'); }
      // short delay so the roll sound can finish and user sees unroll
      setTimeout(() => {
        startTrail();
      }, 700);
    });
  }

  // finish button: instantly reveal
  if (finishBtn) {
    finishBtn.addEventListener('click', () => {
      if (writeInterval) clearInterval(writeInterval);
      writeInterval = null;
      if (body) body.textContent = message;
      finalize();
    });
  }

  // close: roll closed and reset state
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (scroll) { scroll.classList.remove('open'); scroll.classList.add('closed'); }
      if (intro) intro.style.display = 'flex';
      if (body) body.textContent = '';
      idx = 0;
      if (quill) quill.style.display = 'none';
      stopAudio(200);
    });
  }

  // ensure audio stops when page hides
  window.addEventListener('pagehide', () => stopAudio(120));
  window.addEventListener('beforeunload', () => stopAudio(120));
})();
