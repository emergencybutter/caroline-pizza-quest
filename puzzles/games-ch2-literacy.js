// Chapter 2: Language, Reading, Phonics & Bilingual Growth (Puzzles 7–14) — Authentic EN & FR
(() => {
  const { register } = window.PG;

  // Puzzle 7: Word-Family Rocket Builder / Fusée des Mots
  register({
    num: 7,
    cat: 'literacy',
    emoji: '🚀',
    title: 'Word-Family Rocket Builder',
    titleFr: 'Fusée des Syllabes & Mots',
    skill: 'CVC Blending',
    skillFr: 'Assemblage de sons',
    desc: 'Snap the right starting letter onto the rocket nose cone to launch the word!',
    descFr: 'Place la bonne lettre à l’avant de la fusée pour faire décoller le mot !',
    mount(api) {
      const fr = api.isFr;
      const rounds = fr
        ? [
            { family: 'AC', emoji: '🎒', word: 'SAC', ans: 'S', choices: ['S', 'B', 'M'], soundHint: 'S fait sss ! Sss-ac donne SAC !' },
            { family: 'IT', emoji: '🛏️', word: 'LIT', ans: 'L', choices: ['P', 'L', 'R'], soundHint: 'L fait lll ! Lll-it donne LIT !' },
            { family: 'OL', emoji: '🥣', word: 'BOL', ans: 'B', choices: ['B', 'T', 'S'], soundHint: 'B fait bbb ! B-ol donne BOL !' },
            { family: 'UR', emoji: '🧱', word: 'MUR', ans: 'M', choices: ['D', 'F', 'M'], soundHint: 'M fait mmm ! Mmm-ur donne MUR !' }
          ]
        : [
            { family: 'AT', emoji: '🎩', word: 'HAT', ans: 'H', choices: ['H', 'P', 'B'], soundHint: 'H says huh! Huh-at makes HAT!' },
            { family: 'IG', emoji: '🐷', word: 'PIG', ans: 'P', choices: ['D', 'P', 'W'], soundHint: 'P says puh! Puh-ig makes PIG!' },
            { family: 'UN', emoji: '☀️', word: 'SUN', ans: 'S', choices: ['B', 'R', 'S'], soundHint: 'S says sss! Sss-un makes SUN!' },
            { family: 'OP', emoji: '🧹', word: 'MOP', ans: 'M', choices: ['M', 'T', 'H'], soundHint: 'M says mmm! Mmm-op makes MOP!' }
          ];
      let rIdx = 0;

      function render() {
        const r = rounds[rIdx];
        api.setPrompt(fr ? `Construis le mot ${r.word} ! Quelle lettre va devant ${r.family} ?` : `Build the word ${r.word}! Which letter goes on the front of ${r.family}?`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Fusée ${rIdx + 1} sur ${rounds.length}` : `Rocket ${rIdx + 1} of ${rounds.length}` }),
          api.el('div', { text: fr ? 'Appuie sur la première lettre pour construire le mot de l’image !' : 'Tap the starting letter to build the word for this picture!' })
        ]);

        const visual = api.el('div', { class: 'visual-box', style: 'flex-direction:row;flex-wrap:wrap;gap:28px;' });
        const picCard = api.el('div', {
          style: 'background:#fff;border:3px solid #ffd86b;border-radius:22px;padding:18px 28px;text-align:center;cursor:pointer;'
        }, [
          api.el('div', { text: r.emoji, style: 'font-size:4rem;line-height:1.1;' }),
          api.el('div', { text: fr ? '🔊 Appuie pour écouter' : '🔊 Tap to hear', style: 'font-size:0.85rem;font-weight:800;color:var(--ink-soft);' })
        ]);
        picCard.addEventListener('click', () => api.speak(r.word));

        const rocket = api.el('div', {
          style: 'display:flex;align-items:center;gap:8px;background:linear-gradient(90deg,#ff5fa2,#7c4dff);padding:14px 24px;border-radius:999px;color:#fff;font-family:Fredoka,sans-serif;font-size:2.3rem;font-weight:700;box-shadow:0 10px 24px rgba(124,77,255,0.22);transition:transform 0.5s ease;'
        });
        const nose = api.el('span', {
          text: '?',
          style: 'display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:#fff;color:var(--pink-dark);'
        });
        const tail = api.el('span', { text: `${r.family} 🔥` });
        rocket.append(nose, tail);
        visual.append(picCard, rocket);

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? `Quelle lettre commence le mot « ${r.word} » ?` : `What letter starts "${r.word}"?` });
        const row = api.el('div', { class: 'choice-row' });

        r.choices.forEach((ch) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:96px;min-height:90px;font-size:2.2rem;' }, [ch]);
          btn.addEventListener('click', () => {
            if (ch === r.ans) {
              nose.textContent = ch;
              btn.classList.add('correct');
              rocket.style.transform = 'translateX(35px) translateY(-14px) rotate(-6deg)';
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? `🚀 DÉCOLLAGE ! ${r.ans} + ${r.family} = ${r.word} !` : `🚀 BLAST OFF! ${r.ans} + ${r.family} = ${r.word}!`;
              api.speak(fr ? `${r.word} ! Décollage !` : `${r.word}! Blast off!`);
              setTimeout(() => {
                rIdx++;
                if (rIdx >= rounds.length) api.win(fr ? '3-2-1 Décollage ! Tu as lancé les 4 fusées des mots !' : '3-2-1 Blast Off! You launched all 4 word-family rockets!');
                else render();
              }, 1100);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? `Ça ferait ${ch}${r.family} ! Écoute le premier son de ${r.word}.` : `That would make ${ch}${r.family}! Listen for the first sound of ${r.word}.`;
              api.speak(fr ? `${ch.toLowerCase()}${r.family.toLowerCase()}. Essaie encore pour ${r.word} !` : `${ch.toLowerCase()}${r.family.toLowerCase()}. Try again for ${r.word}!`);
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        api.setHint(() => {
          fb.className = 'feedback-bar info';
          fb.textContent = (fr ? 'Indice : ' : 'Hint: ') + r.soundHint;
          api.speak(r.soundHint);
        });

        api.root.append(banner, visual, row, fb);
      }
      render();
    }
  });

  // Puzzle 8: Blend-Sound Bridge / Pont des Sons Complexes
  register({
    num: 8,
    cat: 'literacy',
    emoji: '🌉',
    title: 'Blend-Sound Bridge',
    titleFr: 'Pont des Sons à 2 Lettres',
    skill: 'Blends & Digraphs',
    skillFr: 'Sons complexes',
    desc: 'Repair the rainbow bridge by choosing the right 2-letter starting blend!',
    descFr: 'Répare le pont arc-en-ciel en choisissant le bon son à 2 lettres (CH, FR, TR, CL) !',
    mount(api) {
      const fr = api.isFr;
      const planks = fr
        ? [
            { emoji: '🐱', end: 'AT', ans: 'CH', word: 'CHAT', choices: ['CH', 'FR', 'CL'] },
            { emoji: '🍓', end: 'AISE', ans: 'FR', word: 'FRAISE', choices: ['TR', 'FR', 'PL'] },
            { emoji: '🚂', end: 'AIN', ans: 'TR', word: 'TRAIN', choices: ['CH', 'CL', 'TR'] },
            { emoji: '🔔', end: 'OCHE', ans: 'CL', word: 'CLOCHE', choices: ['CL', 'DR', 'BR'] }
          ]
        : [
            { emoji: '🚢', end: 'IP', ans: 'SH', word: 'SHIP', choices: ['SH', 'CH', 'TH'] },
            { emoji: '🐸', end: 'OG', ans: 'FR', word: 'FROG', choices: ['ST', 'FR', 'BL'] },
            { emoji: '⭐', end: 'AR', ans: 'ST', word: 'STAR', choices: ['CR', 'PL', 'ST'] },
            { emoji: '☁️', end: 'OUD', ans: 'CL', word: 'CLOUD', choices: ['CL', 'DR', 'SW'] }
          ];
      let idx = 0;

      function render() {
        const p = planks[idx];
        api.setPrompt(fr ? `Répare la planche ${idx + 1} ! Quelles deux lettres commencent le mot ${p.word} ?` : `Repair plank ${idx + 1}! Which two letters start the word ${p.word}?`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Planche ${idx + 1} sur ${planks.length}` : `Plank ${idx + 1} of ${planks.length}` }),
          api.el('div', { text: fr ? 'Choisis le bon duo de lettres pour compléter le mot !' : 'Pick the 2-letter blend that finishes the word!' })
        ]);

        const bridgeBar = api.el('div', { class: 'slot-row' });
        planks.forEach((pl, i) => {
          bridgeBar.appendChild(api.el('div', {
            class: 'drop-slot' + (i < idx ? ' filled' : i === idx ? ' highlight' : ''),
            style: 'min-width:110px;min-height:60px;font-size:1.15rem;'
          }, [i < idx ? `✅ ${pl.word}` : i === idx ? `___${pl.end}` : '🪵']));
        });

        const visual = api.el('div', { class: 'visual-box' }, [
          api.el('div', { text: p.emoji, style: 'font-size:4.2rem;' }),
          api.el('div', {
            html: `<span style="color:var(--pink-dark);text-decoration:underline;">___</span>${p.end}`,
            style: 'font-family:Fredoka,sans-serif;font-size:2.4rem;font-weight:700;letter-spacing:2px;'
          })
        ]);

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? `Écoute le début du mot « ${p.word} » !` : `Listen to the first two letters of ${p.word}!` });
        const row = api.el('div', { class: 'choice-row' });

        p.choices.forEach((c) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:104px;min-height:84px;font-size:1.9rem;' }, [c]);
          btn.addEventListener('click', () => {
            if (c === p.ans) {
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? `🌈 Planche réparée ! ${p.ans} + ${p.end} = ${p.word} !` : `🌈 Plank fixed! ${p.ans} + ${p.end} = ${p.word}!`;
              api.speak(p.word);
              setTimeout(() => {
                idx++;
                if (idx >= planks.length) api.win(fr ? 'Le pont arc-en-ciel est réparé ! Bravo pour les sons à 2 lettres !' : 'Rainbow bridge complete! You know your blends and digraphs!');
                else render();
              }, 950);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? `Pas ${c} ! Dis « ${p.word} » doucement et écoute le début.` : `Not quite ${c}! Say "${p.word}" slowly and listen to the start.`;
              api.speak(p.word);
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        api.root.append(banner, bridgeBar, visual, row, fb);
      }
      render();
    }
  });

  // Puzzle 9: Sound-Box Tapper (Digital Elkonin Boxes) / Boîtes à Sons
  register({
    num: 9,
    cat: 'literacy',
    emoji: '🔊',
    title: 'Sound-Box Tapper',
    titleFr: 'Les Boîtes à Sons',
    skill: 'Sound Segmentation',
    skillFr: 'Découper les sons',
    desc: 'Hear each sound in the word and place the letters into the 3 sound boxes!',
    descFr: 'Écoute chaque son du mot et place les lettres dans les 3 boîtes à sons !',
    mount(api) {
      const fr = api.isFr;
      const words = fr
        ? [
            { emoji: '🎒', word: 'SAC', slow: 'sss... aaa... kkk', boxes: ['S', 'A', 'C'], pool: ['S', 'A', 'C', 'M', 'O'] },
            { emoji: '🥣', word: 'BOL', slow: 'bbb... ooo... lll', boxes: ['B', 'O', 'L'], pool: ['B', 'O', 'L', 'P', 'T'] },
            { emoji: '🐱', word: 'CHAT', slow: 'chhh... aaa... (t muet)', boxes: ['CH', 'A', 'T'], pool: ['CH', 'A', 'T', 'S', 'O'], note: 'Regarde : C + H rentre dans UNE seule boîte à son !' }
          ]
        : [
            { emoji: '☀️', word: 'SUN', slow: 'sss... uuu... nnn', boxes: ['S', 'U', 'N'], pool: ['S', 'U', 'N', 'M', 'A'] },
            { emoji: '🐶', word: 'DOG', slow: 'duh... aw... guh', boxes: ['D', 'O', 'G'], pool: ['D', 'O', 'G', 'P', 'T'] },
            { emoji: '🐟', word: 'FISH', slow: 'fff... ih... shhh', boxes: ['F', 'I', 'SH'], pool: ['F', 'I', 'SH', 'C', 'A'], note: 'Notice SH fits together in ONE sound box!' }
          ];
      let wIdx = 0;

      function render() {
        const w = words[wIdx];
        const filled = [];
        api.setPrompt(fr ? `Écris ${w.word} en appuyant sur ses sons dans l’ordre ! ${w.note || ''}` : `Spell ${w.word} by tapping its sounds in order! ${w.note || ''}`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Mot ${wIdx + 1} sur ${words.length}` : `Word ${wIdx + 1} of ${words.length}` }),
          api.el('div', { text: w.note ? (fr ? `Appuie sur chaque son dans l’ordre ! (${w.note})` : `Tap each sound in order! (${w.note})`) : (fr ? 'Appuie sur les lettres dans l’ordre pour remplir les 3 boîtes !' : 'Tap the letters in order to fill the 3 sound boxes!') })
        ]);

        const visual = api.el('div', { class: 'visual-box' });
        const topRow = api.el('div', { class: 'choice-row' });
        const pic = api.el('div', { text: w.emoji, style: 'font-size:4rem;' });
        const snailBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🐌 Écouter lentement' : '🐌 Hear Slowly' });
        snailBtn.addEventListener('click', () => api.speak(w.slow));
        const fastBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🔊 Écouter le mot' : '🔊 Hear Word' });
        fastBtn.addEventListener('click', () => api.speak(w.word));
        topRow.append(pic, fastBtn, snailBtn);

        const boxRow = api.el('div', { class: 'slot-row' });
        const poolRow = api.el('div', { class: 'choice-row' });
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie d’abord sur le son #1 !' : 'Tap sound #1 first!' });

        function redraw() {
          boxRow.innerHTML = '';
          w.boxes.forEach((expected, i) => {
            const val = filled[i];
            boxRow.appendChild(api.el('div', {
              class: 'drop-slot' + (val ? ' filled' : i === filled.length ? ' highlight' : ''),
              style: `min-width:${expected.length > 1 ? 100 : 82}px;min-height:82px;font-size:2rem;`
            }, [val || `${i + 1}`]));
          });

          poolRow.innerHTML = '';
          w.pool.forEach((tile) => {
            const used = filled.includes(tile);
            const btn = api.el('button', {
              type: 'button',
              class: 'choice-btn' + (used ? ' dimmed' : ''),
              style: 'min-width:86px;min-height:78px;font-size:1.85rem;'
            }, [tile]);
            btn.disabled = used;
            btn.addEventListener('click', () => {
              const target = w.boxes[filled.length];
              if (tile === target) {
                filled.push(tile);
                api.sfx.step();
                fb.className = 'feedback-bar success';
                if (filled.length === w.boxes.length) {
                  fb.textContent = fr ? `🎉 Super ! ${w.boxes.join(' - ')} = ${w.word} !` : `🎉 You segmented ${w.boxes.join(' - ')} = ${w.word}!`;
                  api.speak(w.word);
                  redraw();
                  setTimeout(() => {
                    wIdx++;
                    if (wIdx >= words.length) api.win(fr ? 'Super oreilles ! Tu as rempli toutes les boîtes à sons !' : 'Super phonics ears! You tapped every sound box!');
                    else render();
                  }, 1050);
                } else {
                  fb.textContent = fr ? `Bravo ! Trouve maintenant le son #${filled.length + 1} !` : `Great! Now find sound #${filled.length + 1}!`;
                  redraw();
                }
              } else {
                btn.classList.add('wrong');
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? `Appuie sur 🐌 Écouter lentement pour entendre le son #${filled.length + 1} !` : `Try tapping 🐌 Hear Slowly to listen for sound #${filled.length + 1}!`;
                setTimeout(() => btn.classList.remove('wrong'), 420);
              }
            });
            poolRow.appendChild(btn);
          });
        }

        visual.append(topRow, boxRow);
        api.root.append(banner, visual, poolRow, fb);
        redraw();
      }
      render();
    }
  });

  // Puzzle 10: Silly Sentence Silo / Machine à Phrases Rigolotes
  register({
    num: 10,
    cat: 'literacy',
    emoji: '🤪',
    title: 'Silly Sentence Silo',
    titleFr: 'Machine à Phrases Rigolotes',
    skill: 'Sentence Building',
    skillFr: 'Construire une phrase',
    desc: 'Build a real sentence that matches the funny picture—then invent your own silly sentences!',
    descFr: 'Construis la phrase qui correspond à l’image, puis invente tes propres phrases rigolotes !',
    mount(api) {
      const fr = api.isFr;
      const whos = [
        { id: 'cat', text: fr ? 'Le petit chat' : 'The tiny cat', emoji: '🐱' },
        { id: 'uni', text: fr ? 'Une licorne rose' : 'A pink unicorn', emoji: '🦄' },
        { id: 'frog', text: fr ? 'La petite grenouille' : 'The baby frog', emoji: '🐸' }
      ];
      const verbs = [
        { id: 'ate', text: fr ? 'mange' : 'ate', emoji: '😋' },
        { id: 'rode', text: fr ? 'conduit' : 'rode', emoji: '💨' },
        { id: 'painted', text: fr ? 'peint' : 'painted', emoji: '🎨' }
      ];
      const whats = [
        { id: 'pizza', text: fr ? 'une pizza géante !' : 'a giant pizza!', emoji: '🍕' },
        { id: 'bus', text: fr ? 'un bus jaune !' : 'a yellow bus!', emoji: '🚌' },
        { id: 'hat', text: fr ? 'un chapeau magique !' : 'a sparkly hat!', emoji: '🎩' }
      ];

      const challenges = [
        { who: 'frog', verb: 'ate', what: 'pizza' },
        { who: 'uni', verb: 'rode', what: 'bus' }
      ];

      let cIdx = 0;
      let freeMode = false;
      let sel = { who: 'cat', verb: 'ate', what: 'hat' };

      function render() {
        const target = challenges[cIdx];
        api.root.innerHTML = '';

        const promptText = freeMode
          ? (fr ? 'Mode Rigolo Libre ! Mélange Qui + Action + Quoi, puis écoute ta phrase !' : 'Free Silly Mode! Mix any Who + Action + What, then tap Read & Show!')
          : (fr ? 'Défi : Construis la phrase exacte qui correspond aux 3 images !' : 'Challenge: Build the exact sentence that matches the picture!');
        api.setPrompt(promptText);

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: freeMode ? (fr ? '🎨 Mode Libre Rigolo' : '🎨 Free Silly Mode') : (fr ? `Défi ${cIdx + 1} sur ${challenges.length}` : `Challenge ${cIdx + 1} of ${challenges.length}`) }),
          api.el('div', { text: promptText })
        ]);

        const scene = api.el('div', { class: 'visual-box' });
        const preview = api.el('div', { style: 'font-size:3.2rem;letter-spacing:10px;' });
        const sentenceOut = api.el('div', { style: 'font-family:Fredoka,sans-serif;font-size:1.55rem;color:var(--purple-dark);text-align:center;' });

        if (!freeMode) {
          const tw = whos.find((x) => x.id === target.who);
          const tv = verbs.find((x) => x.id === target.verb);
          const to = whats.find((x) => x.id === target.what);
          scene.appendChild(api.el('div', { text: fr ? 'Décris cette image :' : 'Match this picture:', style: 'font-weight:800;color:var(--ink-soft);' }));
          preview.textContent = `${tw.emoji} ${tv.emoji} ${to.emoji}`;
          scene.append(preview, sentenceOut);
        } else {
          scene.append(preview, sentenceOut);
        }

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Choisis dans Violet (Qui), Rose (Action) et Turquoise (Quoi) !' : 'Pick one from Purple (Who), Pink (Action), and Teal (What)!' });

        function makeCol(title, color, list, key) {
          const col = api.el('div', { style: `flex:1;min-width:190px;background:${color}12;border:2.5px solid ${color}55;border-radius:20px;padding:12px;display:flex;flex-direction:column;gap:8px;` });
          col.appendChild(api.el('div', { text: title, style: `font-family:Fredoka,sans-serif;font-weight:700;color:${color};text-align:center;` }));
          list.forEach((item) => {
            const btn = api.el('button', {
              type: 'button',
              class: 'choice-btn' + (sel[key] === item.id ? ' selected' : ''),
              style: 'min-height:54px;font-size:1rem;width:100%;'
            }, [item.text]);
            btn.addEventListener('click', () => {
              sel[key] = item.id;
              api.sfx.click();
              updateSentence();
              renderCols();
            });
            col.appendChild(btn);
          });
          return col;
        }

        const colsWrap = api.el('div', { style: 'display:flex;flex-wrap:wrap;gap:12px;width:100%;max-width:780px;' });
        function renderCols() {
          colsWrap.innerHTML = '';
          colsWrap.append(
            makeCol(fr ? '1. QUI' : '1. WHO', '#7c4dff', whos, 'who'),
            makeCol(fr ? '2. FAIT QUOI' : '2. DOES WHAT', '#ff5fa2', verbs, 'verb'),
            makeCol(fr ? '3. QUOI' : '3. WHAT', '#18b8a8', whats, 'what')
          );
        }

        function updateSentence() {
          const w = whos.find((x) => x.id === sel.who);
          const v = verbs.find((x) => x.id === sel.verb);
          const o = whats.find((x) => x.id === sel.what);
          sentenceOut.textContent = `« ${w.text} ${v.text} ${o.text} »`;
          if (freeMode) preview.textContent = `${w.emoji} ${v.emoji} ${o.emoji}`;
        }

        const readBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: freeMode ? (fr ? '🗣️ Lire ma phrase rigolote !' : '🗣️ Read My Silly Sentence!') : (fr ? '✅ Vérifier et Lire !' : '✅ Check & Read!') });
        readBtn.addEventListener('click', () => {
          const w = whos.find((x) => x.id === sel.who);
          const v = verbs.find((x) => x.id === sel.verb);
          const o = whats.find((x) => x.id === sel.what);
          const full = `${w.text} ${v.text} ${o.text}`;
          api.speak(full);
          if (freeMode) {
            api.sfx.pop();
            api.confetti(30);
            fb.className = 'feedback-bar success';
            fb.textContent = `😂 Haha ! « ${full} »`;
            return;
          }
          if (sel.who === target.who && sel.verb === target.verb && sel.what === target.what) {
            api.sfx.step();
            fb.className = 'feedback-bar success';
            fb.textContent = (fr ? '🎉 Exactement ! ' : '🎉 Spot on! ') + `« ${full} »`;
            setTimeout(() => {
              cIdx++;
              if (cIdx >= challenges.length) {
                api.win(fr ? 'Super lecture ! Tu as construit toutes les phrases rigolotes !' : 'Wonderful reading and sentence building! You matched every silly picture!');
              } else {
                render();
              }
            }, 1300);
          } else {
            api.sfx.wrong();
            fb.className = 'feedback-bar try';
            fb.textContent = fr ? 'Regarde bien les 3 images et change une colonne !' : 'Look closely at the 3 emojis in the picture—adjust one of your columns!';
          }
        });

        const modeBtn = api.el('button', { type: 'button', class: 'icon-btn', text: freeMode ? (fr ? '🎯 Retour aux défis' : '🎯 Back to Challenges') : (fr ? '🎨 Mode Libre Rigolo' : '🎨 Try Free Silly Mode') });
        modeBtn.addEventListener('click', () => {
          freeMode = !freeMode;
          render();
        });

        api.root.append(banner, scene, colsWrap, api.el('div', { class: 'choice-row' }, [readBtn, modeBtn]), fb);
        renderCols();
        updateSentence();
      }
      render();
    }
  });

  // Puzzle 11: Rhyme-Time Train / Le Train des Rimes
  register({
    num: 11,
    cat: 'literacy',
    emoji: '🚂',
    title: 'Rhyme-Time Train',
    titleFr: 'Le Train des Rimes',
    skill: 'Rhyming',
    skillFr: 'Rimes',
    desc: 'Pop the non-rhyme and hitch rhyming train cars—in English AND French!',
    descFr: 'Trouve l’intrus qui ne rime pas et accroche les wagons qui riment en français et en anglais !',
    mount(api) {
      const fr = api.isFr;
      const rounds = fr
        ? [
            {
              mode: 'odd',
              lang: 'fr-FR',
              prompt: 'Trois mots riment ensemble ! Appuie sur le mot qui NE rime PAS !',
              items: [
                { emoji: '🐱', label: 'CHAT', ok: false },
                { emoji: '🐀', label: 'RAT', ok: false },
                { emoji: '🍽️', label: 'PLAT', ok: false },
                { emoji: '🐶', label: 'CHIEN', ok: true }
              ]
            },
            {
              mode: 'train',
              lang: 'fr-FR',
              engine: { emoji: '⛵', label: 'BATEAU' },
              prompt: 'Accroche le wagon qui rime avec BATEAU !',
              items: [
                { emoji: '🎈', label: 'BALLON', ok: false },
                { emoji: '🎂', label: 'GÂTEAU', ok: true },
                { emoji: '🌞', label: 'SOLEIL', ok: false }
              ]
            },
            {
              mode: 'train',
              lang: 'en-US',
              engine: { emoji: '🎂', label: 'CAKE' },
              prompt: 'Bonus en anglais ! Accroche le wagon qui rime avec CAKE !',
              items: [
                { emoji: '🐍', label: 'SNAKE', ok: true },
                { emoji: '🐸', label: 'FROG', ok: false },
                { emoji: '🚌', label: 'BUS', ok: false }
              ]
            }
          ]
        : [
            {
              mode: 'odd',
              lang: 'en-US',
              prompt: 'Three words rhyme! Tap the ONE word that does NOT rhyme!',
              items: [
                { emoji: '🐱', label: 'CAT', ok: false },
                { emoji: '🎩', label: 'HAT', ok: false },
                { emoji: '🦇', label: 'BAT', ok: false },
                { emoji: '🐶', label: 'DOG', ok: true }
              ]
            },
            {
              mode: 'train',
              lang: 'en-US',
              engine: { emoji: '🎂', label: 'CAKE' },
              prompt: 'Hitch the car that rhymes with CAKE!',
              items: [
                { emoji: '🐍', label: 'SNAKE', ok: true },
                { emoji: '🐸', label: 'FROG', ok: false },
                { emoji: '🚌', label: 'BUS', ok: false }
              ]
            },
            {
              mode: 'train',
              lang: 'fr-FR',
              engine: { emoji: '⛵', label: 'BATEAU' },
              prompt: 'French Bonus! Hitch the word that rhymes with BATEAU!',
              items: [
                { emoji: '🎈', label: 'BALLON', ok: false },
                { emoji: '🎂', label: 'GÂTEAU', ok: true },
                { emoji: '🌞', label: 'SOLEIL', ok: false }
              ]
            }
          ];
      let rIdx = 0;

      function render() {
        const r = rounds[rIdx];
        api.setPrompt(r.prompt, r.lang);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Gare ${rIdx + 1} sur ${rounds.length}` : `Station ${rIdx + 1} of ${rounds.length}` }),
          api.el('div', { text: r.prompt })
        ]);

        if (r.mode === 'train') {
          api.root.appendChild(api.el('div', { class: 'visual-box' }, [
            api.el('div', { text: `🚂 ${r.engine.emoji} ${r.engine.label}  +  [ ? ]`, style: 'font-family:Fredoka,sans-serif;font-size:2rem;color:var(--purple-dark);' })
          ]));
        }

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Dis les mots à voix haute pour entendre la fin !' : 'Say the words aloud to hear their endings!' });
        const row = api.el('div', { class: 'choice-row' });

        r.items.forEach((item) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:130px;min-height:108px;' }, [
            api.el('span', { class: 'emoji', text: item.emoji, style: 'font-size:2.5rem;' }),
            api.el('span', { class: 'label', text: item.label })
          ]);
          btn.addEventListener('click', () => {
            api.speak(item.label, r.lang);
            if (item.ok) {
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = r.mode === 'odd'
                ? (fr ? `🎉 Bravo ! ${item.label} ne rime pas avec les autres !` : `🎉 Yes! ${item.label} does not rhyme with the others!`)
                : `🚂 Tchou-tchou ! ${r.engine.label} & ${item.label} !`;
              setTimeout(() => {
                rIdx++;
                if (rIdx >= rounds.length) api.win(fr ? 'En voiture ! Championne des rimes en français et en anglais !' : 'All aboard! Fantastic English and French rhyming!');
                else render();
              }, 1100);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = r.mode === 'odd'
                ? (fr ? `${item.label} rime bien ! Cherche celui qui finit différemment.` : `${item.label} rhymes! Find the one that sounds different.`)
                : (fr ? `Écoute bien la fin de ${item.label} — essaie un autre wagon !` : `Listen to the end of ${item.label}—try another car!`);
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        api.root.append(banner, row, fb);
      }
      render();
    }
  });

  // Puzzle 12: Magic-E Transformation Lab / Labo du E Magique
  register({
    num: 12,
    cat: 'literacy',
    emoji: '🪄',
    title: 'Magic-E Transformation Lab',
    titleFr: 'Le Labo du E Magique',
    skill: 'Long Vowels',
    skillFr: 'Le E magique',
    desc: 'Wave the Magic E wand to transform short-vowel words into long-vowel words!',
    descFr: 'Agite la baguette du E magique pour réveiller la dernière lettre muette (PETIT → PETITE) !',
    mount(api) {
      const fr = api.isFr;
      const pairs = fr
        ? [
            { shortW: 'PETIT', shortE: '🐭', longW: 'PETITE', longE: '👧', note: 'Le T muet se réveille grâce au E magique !' },
            { shortW: 'GRAND', shortE: '🦒', longW: 'GRANDE', longE: '🏰', note: 'Le D muet se fait entendre grâce au E magique !' },
            { shortW: 'VERT', shortE: '🐸', longW: 'VERTE', longE: '🍏', note: 'Le T de VERT se réveille pour faire une pomme VERTE !' }
          ]
        : [
            { shortW: 'CAP', shortE: '🧢', longW: 'CAPE', longE: '🦸', note: 'The A says its own long name!' },
            { shortW: 'KIT', shortE: '🧰', longW: 'KITE', longE: '🪁', note: 'The I says its own long name!' },
            { shortW: 'TUB', shortE: '🛁', longW: 'TUBE', longE: '🧪', note: 'The U says its own long name!' }
          ];
      let idx = 0;
      let transformed = false;
      let quizMode = false;

      function render() {
        api.root.innerHTML = '';
        if (quizMode) {
          const qPrompt = fr ? 'Quiz final du E magique ! Comment s’écrit une pomme VERTE ?' : 'Final Magic-E Quiz! Which word spells KITE?';
          const qEmoji = fr ? '🍏' : '🪁';
          const qOpts = fr ? ['VERT', 'VERTE'] : ['KIT', 'KITE'];
          const qAns = fr ? 'VERTE' : 'KITE';
          api.setPrompt(qPrompt);
          const banner = api.el('div', { class: 'prompt-banner' }, [
            api.el('div', { class: 'round-pill', text: fr ? 'Quiz Final !' : 'Final Quiz!' }),
            api.el('div', { text: qPrompt })
          ]);
          const pic = api.el('div', { class: 'visual-box' }, [api.el('div', { text: qEmoji, style: 'font-size:4.5rem;' })]);
          const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'On entend le son « t » à la fin de VERTE !' : 'Listen: K-EYE-T has a long I sound!' });
          const row = api.el('div', { class: 'choice-row' });
          qOpts.forEach((w) => {
            const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:140px;font-size:2rem;' }, [w]);
            btn.addEventListener('click', () => {
              api.speak(w);
              if (w === qAns) {
                btn.classList.add('correct');
                api.win(fr ? 'Abracadabra ! Tu maîtrises le E magique !' : 'Abracadabra! You mastered the Magic E!');
              } else {
                btn.classList.add('wrong');
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? 'Sans le E magique, le T est muet ! Choisis VERTE avec le E !' : 'KIT has a short /i/ sound. Tap KITE with the Magic E!';
                setTimeout(() => btn.classList.remove('wrong'), 420);
              }
            });
            row.appendChild(btn);
          });
          api.root.append(banner, pic, row, fb);
          return;
        }

        const p = pairs[idx];
        api.setPrompt(fr ? `Regarde le mot ${p.shortW}. Appuie sur la baguette du E magique pour le transformer !` : `Look at ${p.shortW}. Tap the Magic E wand to see what it transforms into!`);
        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Tour de magie ${idx + 1} sur ${pairs.length}` : `Magic Trick ${idx + 1} of ${pairs.length}` }),
          api.el('div', { text: fr ? 'Appuie sur la baguette magique pour ajouter un E à la fin !' : 'Tap the sparkly Magic E wand to add E to the end!' })
        ]);

        const stage = api.el('div', { class: 'visual-box' });
        const emojiEl = api.el('div', { text: transformed ? p.longE : p.shortE, style: 'font-size:4.5rem;transition:transform 0.3s ease;' });
        const wordEl = api.el('div', {
          text: transformed ? p.longW : p.shortW,
          style: 'font-family:Fredoka,sans-serif;font-size:3rem;letter-spacing:6px;color:var(--purple-dark);'
        });
        stage.append(emojiEl, wordEl);

        const fb = api.el('div', {
          class: 'feedback-bar ' + (transformed ? 'success' : 'info'),
          text: transformed
            ? `✨ POUF ! ${p.shortW} → ${p.longW} ! ${p.note}`
            : (fr ? `Pour l’instant c’est écrit ${p.shortW}. Agite le E magique !` : `Right now it says ${p.shortW}. Wave the Magic E!`)
        });

        const btn = api.el('button', {
          type: 'button',
          class: 'primary-btn ' + (transformed ? 'mint' : ''),
          text: transformed ? (fr ? 'Tour suivant ➡️' : 'Next Magic Trick ➡️') : (fr ? '🪄 Ajouter le E magique !' : '🪄 Add Magic E!')
        });
        btn.addEventListener('click', () => {
          if (!transformed) {
            transformed = true;
            api.sfx.step();
            api.confetti(25);
            api.speak(fr ? `${p.shortW} devient ${p.longW} !` : `${p.shortW} becomes ${p.longW}!`);
            render();
          } else {
            transformed = false;
            idx++;
            if (idx >= pairs.length) quizMode = true;
            render();
          }
        });

        api.root.append(banner, stage, btn, fb);
      }
      render();
    }
  });

  // Puzzle 13: Bilingual Picture-Pair Bridge / Pont Bilingue
  register({
    num: 13,
    cat: 'literacy',
    emoji: '🇫🇷',
    title: 'Bilingual Picture-Pair Bridge',
    titleFr: 'Pont Bilingue Français ↔ Anglais',
    skill: 'English ↔ French',
    skillFr: 'Français ↔ Anglais',
    desc: 'Tap an English picture and match it to its spoken French word!',
    descFr: 'Relie chaque image en français à son mot en anglais avec la prononciation !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        {
          title: fr ? 'Manche 1 : Mots jumeaux faciles !' : 'Round 1: Easy Cognates!',
          pairs: [
            { id: 'pizza', emoji: '🍕', en: 'Pizza', fr: 'la pizza' },
            { id: 'banana', emoji: '🍌', en: 'Banana', fr: 'la banane' },
            { id: 'train', emoji: '🚂', en: 'Train', fr: 'le train' },
            { id: 'giraffe', emoji: '🦒', en: 'Giraffe', fr: 'la girafe' }
          ]
        },
        {
          title: fr ? 'Manche 2 : Mots d’histoires !' : 'Round 2: Story Words!',
          pairs: [
            { id: 'cat', emoji: '🐱', en: 'Cat', fr: 'le chat' },
            { id: 'sun', emoji: '☀️', en: 'Sun', fr: 'le soleil' },
            { id: 'boat', emoji: '⛵', en: 'Boat', fr: 'le bateau' },
            { id: 'star', emoji: '⭐', en: 'Star', fr: "l'étoile" }
          ]
        }
      ];
      let rIdx = 0;

      function render() {
        const r = rounds[rIdx];
        const matched = new Set();
        let selectedLeft = null;
        const rightList = [...r.pairs].sort((a, b) => (fr ? a.en.localeCompare(b.en) : a.fr.localeCompare(b.fr)));

        api.setPrompt(fr
          ? `${r.title} Appuie sur une image à gauche, puis trouve son mot en anglais à droite !`
          : `${r.title} Tap a picture on the left, then tap its French twin on the right!`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: r.title }),
          api.el('div', { text: fr ? 'Appuie sur une image française à gauche, puis sur son jumeau anglais à droite !' : 'Tap an English picture, then match its French word! (Tap French words to hear them!)' })
        ]);

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Choisis une image à gauche pour commencer !' : 'Pick any picture on the left to start!' });
        const cols = api.el('div', { class: 'side-by-side', style: 'max-width:680px;' });
        const leftCol = api.el('div', { style: 'display:flex;flex-direction:column;gap:10px;' });
        const rightCol = api.el('div', { style: 'display:flex;flex-direction:column;gap:10px;' });

        function drawCols() {
          leftCol.innerHTML = '';
          rightCol.innerHTML = '';
          r.pairs.forEach((p) => {
            const done = matched.has(p.id);
            const leftWord = fr ? p.fr : p.en;
            const leftFlag = fr ? '🇫🇷' : '🇺🇸';
            const btn = api.el('button', {
              type: 'button',
              class: 'choice-btn' + (done ? ' correct' : selectedLeft === p.id ? ' selected' : ''),
              style: 'flex-direction:row;justify-content:flex-start;gap:12px;width:100%;'
            }, [
              api.el('span', { text: p.emoji, style: 'font-size:2rem;' }),
              api.el('span', { text: `${leftFlag} ${leftWord}` })
            ]);
            btn.disabled = done;
            btn.addEventListener('click', () => {
              selectedLeft = p.id;
              api.sfx.click();
              api.speak(leftWord, fr ? 'fr-FR' : 'en-US');
              fb.className = 'feedback-bar info';
              fb.textContent = fr ? `Trouve « ${leftWord} » en anglais à droite !` : `Find "${leftWord}" in French on the right!`;
              drawCols();
            });
            leftCol.appendChild(btn);
          });

          rightList.forEach((p) => {
            const done = matched.has(p.id);
            const rightWord = fr ? p.en : p.fr;
            const rightFlag = fr ? '🇺🇸' : '🇫🇷';
            const btn = api.el('button', {
              type: 'button',
              class: 'choice-btn' + (done ? ' correct' : ''),
              style: 'flex-direction:row;justify-content:center;gap:10px;width:100%;'
            }, [api.el('span', { text: `${rightFlag} ${rightWord}` })]);
            btn.disabled = done;
            btn.addEventListener('click', () => {
              api.speak(rightWord, fr ? 'en-US' : 'fr-FR');
              if (!selectedLeft) {
                fb.textContent = fr ? `C’est « ${rightWord} » ! Choisis d’abord une image à gauche.` : `That says "${rightWord}"! Tap an English picture on the left first.`;
                return;
              }
              if (selectedLeft === p.id) {
                matched.add(p.id);
                selectedLeft = null;
                api.sfx.step();
                fb.className = 'feedback-bar success';
                fb.textContent = `🎉 Magnifique ! ${p.fr} = ${p.en} !`;
                drawCols();
                if (matched.size === r.pairs.length) {
                  setTimeout(() => {
                    rIdx++;
                    if (rIdx >= rounds.length) api.win(fr ? 'Bravo ! Tu parles déjà super bien français et anglais !' : 'Bravo! Magnifique! You bridged English and French!');
                    else render();
                  }, 1000);
                }
              } else {
                btn.classList.add('wrong');
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? `Oups, « ${rightWord} » va avec une autre image ! Réessaie !` : `Ooh, "${rightWord}" belongs to another picture! Try again!`;
                setTimeout(() => btn.classList.remove('wrong'), 420);
              }
            });
            rightCol.appendChild(btn);
          });
        }

        cols.append(leftCol, rightCol);
        api.root.append(banner, cols, fb);
        drawCols();
      }
      render();
    }
  });

  // Puzzle 14: The Riddle Door / La Porte aux Devinettes
  register({
    num: 14,
    cat: 'literacy',
    emoji: '🚪',
    title: 'The Riddle Door',
    titleFr: 'La Porte aux Devinettes',
    skill: 'Riddle Comprehension',
    skillFr: 'Devinettes',
    desc: 'Solve 3 rhyming riddles to unlock the secret castle door!',
    descFr: 'Résous 3 devinettes pour ouvrir la grande porte secrète du château !',
    mount(api) {
      const fr = api.isFr;
      const riddles = fr
        ? [
            {
              text: '« Je porte ma maison sur mon dos, et j’avance tout doucement sans jamais courir. Qui suis-je ? »',
              ans: 'turtle',
              options: [
                { id: 'turtle', emoji: '🐢', label: 'Tortue' },
                { id: 'rabbit', emoji: '🐰', label: 'Lapin' },
                { id: 'duck', emoji: '🦆', label: 'Canard' },
                { id: 'crab', emoji: '🦀', label: 'Crabe' }
              ]
            },
            {
              text: '« Je vis tout en haut dans le ciel et je scintille la nuit avec ma lumière dorée. Qui suis-je ? »',
              ans: 'star',
              options: [
                { id: 'cloud', emoji: '☁️', label: 'Nuage' },
                { id: 'star', emoji: '⭐', label: 'Étoile' },
                { id: 'rainbow', emoji: '🌈', label: 'Arc-en-ciel' },
                { id: 'kite', emoji: '🪁', label: 'Cerf-volant' }
              ]
            },
            {
              text: '« J’ai de grandes roues, je suis jaune comme un citron et j’emmène les enfants à l’école ! Qui suis-je ? »',
              ans: 'bus',
              options: [
                { id: 'bus', emoji: '🚌', label: 'Bus scolaire' },
                { id: 'boat', emoji: '⛵', label: 'Voilier' },
                { id: 'train', emoji: '🚂', label: 'Train' },
                { id: 'scooter', emoji: '🛴', label: 'Trottinette' }
              ]
            }
          ]
        : [
            {
              text: '“I carry my house right on my back, and walk very slowly down the track. Who am I?”',
              ans: 'turtle',
              options: [
                { id: 'turtle', emoji: '🐢', label: 'Turtle' },
                { id: 'rabbit', emoji: '🐰', label: 'Rabbit' },
                { id: 'duck', emoji: '🦆', label: 'Duck' },
                { id: 'crab', emoji: '🦀', label: 'Crab' }
              ]
            },
            {
              text: '“I live in the sky and shine at night, I twinkle high with silver light. What am I?”',
              ans: 'star',
              options: [
                { id: 'cloud', emoji: '☁️', label: 'Cloud' },
                { id: 'star', emoji: '⭐', label: 'Star' },
                { id: 'rainbow', emoji: '🌈', label: 'Rainbow' },
                { id: 'kite', emoji: '🪁', label: 'Kite' }
              ]
            },
            {
              text: '“I have big wheels and carry kids, I’m bright and yellow as a lemon lid! What am I?”',
              ans: 'bus',
              options: [
                { id: 'bus', emoji: '🚌', label: 'School Bus' },
                { id: 'boat', emoji: '⛵', label: 'Sailboat' },
                { id: 'train', emoji: '🚂', label: 'Train' },
                { id: 'scooter', emoji: '🛴', label: 'Scooter' }
              ]
            }
          ];
      let idx = 0;

      function render() {
        const r = riddles[idx];
        api.setPrompt(r.text);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Devinette ${idx + 1} sur ${riddles.length}` : `Riddle ${idx + 1} of ${riddles.length}` }),
          api.el('div', { text: `🚪 ${r.text}` })
        ]);
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur la réponse pour ouvrir la porte !' : 'Tap the answer to unlock the door!' });
        const row = api.el('div', { class: 'choice-row' });

        r.options.forEach((opt) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:132px;min-height:106px;' }, [
            api.el('span', { class: 'emoji', text: opt.emoji, style: 'font-size:2.5rem;' }),
            api.el('span', { class: 'label', text: opt.label })
          ]);
          btn.addEventListener('click', () => {
            if (opt.id === r.ans) {
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? `🔓 OUVERT ! C’est : ${opt.label} !` : `🔓 CREAK-OPEN! It’s a ${opt.label}!`;
              api.speak(fr ? `Oui ! ${opt.label} !` : `Yes! A ${opt.label}!`);
              setTimeout(() => {
                idx++;
                if (idx >= riddles.length) api.win(fr ? 'Championne des devinettes ! Toutes les portes du château sont ouvertes !' : 'Riddle Master! Every castle door swung wide open!');
                else render();
              }, 1050);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? `Bien essayé, pas ${opt.label} ! Réécoute les indices de la devinette.` : `Good guess, not ${opt.label}! Listen to the riddle clues again.`;
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        api.root.append(banner, row, fb);
      }
      render();
    }
  });
})();
