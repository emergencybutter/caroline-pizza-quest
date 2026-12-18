// Chapter 3: Number Sense, Early Math & Pattern Thinking (Puzzles 15–22) — Bilingual EN / FR
(() => {
  const { register } = window.PG;

  // Puzzle 15: Ten-Frame Bakery
  register({
    num: 15,
    cat: 'math',
    emoji: '🧁',
    title: 'Ten-Frame Bakery',
    titleFr: 'La Pâtisserie des Boîtes de 10',
    skill: 'Making 10 & Bonds',
    skillFr: 'Compléments à 10',
    desc: 'Fill the 10-cupcake tray to discover number bonds and teen numbers!',
    descFr: 'Remplis le plateau de 10 cupcakes pour découvrir les compléments à 10 et les nombres jusqu’à 19 !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        { type: 'fill10', start: 7, prompt: fr ? 'Il y a 7 cupcakes sur le plateau. Appuie sur les cases vides pour arriver à 10 !' : 'There are 7 cupcakes in the tray. Tap empty slots to make 10! How many did we add?' },
        { type: 'fill10', start: 4, prompt: fr ? 'Il y a 4 cupcakes sur le plateau. Complète jusqu’à 10 !' : 'There are 4 cupcakes in the tray. Fill the rest to make 10!' },
        { type: 'teen', target: 14, prompt: fr ? 'Un plateau plein fait 10 ! Ajoute des cupcakes dans le 2e plateau pour en avoir 14 !' : 'One full tray is 10! Tap slots in the second tray to bake 14 cupcakes total!' }
      ];
      let rIdx = 0;

      function render() {
        const r = rounds[rIdx];
        api.setPrompt(r.prompt);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Commande ${rIdx + 1} sur ${rounds.length}` : `Order ${rIdx + 1} of ${rounds.length}` }),
          api.el('div', { text: r.prompt })
        ]);
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur les cases vides pour poser des cupcakes !' : 'Tap empty tray slots to place cupcakes!' });

        if (r.type === 'fill10') {
          let added = 0;
          const need = 10 - r.start;
          const visual = api.el('div', { class: 'visual-box' });
          const grid = api.el('div', { class: 'mini-grid', style: 'grid-template-columns:repeat(5,62px);background:#fff4dd;padding:12px;border-radius:18px;border:3px solid #f0c975;' });
          const eq = api.el('div', { style: 'font-family:Fredoka,sans-serif;font-size:1.5rem;color:var(--purple-dark);' });

          function drawTray() {
            grid.innerHTML = '';
            eq.textContent = `${r.start} + ${added} = ${r.start + added}`;
            for (let i = 0; i < 10; i++) {
              const isStart = i < r.start;
              const isAdded = i >= r.start && i < r.start + added;
              const cell = api.el('button', {
                type: 'button',
                class: 'grid-cell',
                style: `width:62px;height:62px;${isStart ? 'background:#ffe8f4;border-color:#ff8ec0;' : isAdded ? 'background:#dffaf0;border-color:#1fd196;' : ''}`
              }, [isStart ? '🧁' : isAdded ? '🫐' : '']);
              cell.addEventListener('click', () => {
                if (isStart) return;
                if (isAdded) { added--; api.sfx.click(); }
                else { added++; api.sfx.pop(); }
                drawTray();
                if (added === need) {
                  api.sfx.step();
                  fb.className = 'feedback-bar success';
                  fb.textContent = fr ? `🎉 Miam ! ${r.start} + ${need} = 10 !` : `🎉 Sweet! ${r.start} + ${need} = 10!`;
                  api.speak(fr ? `${r.start} plus ${need} égale 10 !` : `${r.start} plus ${need} equals 10!`);
                  setTimeout(() => { rIdx++; render(); }, 1100);
                }
              });
              grid.appendChild(cell);
            }
          }

          visual.append(grid, eq);
          api.root.append(banner, visual, fb);
          drawTray();
        } else {
          let extra = 0;
          const need = r.target - 10;
          const visual = api.el('div', { class: 'visual-box' });
          const trays = api.el('div', { class: 'choice-row' });
          const eq = api.el('div', { style: 'font-family:Fredoka,sans-serif;font-size:1.55rem;color:var(--purple-dark);' });

          function drawTeen() {
            trays.innerHTML = '';
            eq.textContent = `10 + ${extra} = ${10 + extra}`;
            const t1 = api.el('div', { class: 'mini-grid', style: 'grid-template-columns:repeat(5,48px);background:#fff4dd;padding:10px;border-radius:16px;border:3px solid #f0c975;' });
            for (let i = 0; i < 10; i++) {
              t1.appendChild(api.el('div', { class: 'grid-cell', style: 'width:48px;height:48px;background:#ffe8f4;' }, ['🧁']));
            }
            const t2 = api.el('div', { class: 'mini-grid', style: 'grid-template-columns:repeat(5,48px);background:#fff4dd;padding:10px;border-radius:16px;border:3px solid #f0c975;' });
            for (let i = 0; i < 10; i++) {
              const filled = i < extra;
              const cell = api.el('button', {
                type: 'button',
                class: 'grid-cell',
                style: `width:48px;height:48px;${filled ? 'background:#dffaf0;border-color:#1fd196;' : ''}`
              }, [filled ? '🫐' : '']);
              cell.addEventListener('click', () => {
                if (filled) extra--;
                else extra++;
                api.sfx.pop();
                drawTeen();
              });
              t2.appendChild(cell);
            }
            trays.append(t1, t2);
          }

          const checkBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '🧁 Servir les 14 Cupcakes !' : '🧁 Serve 14 Cupcakes!' });
          checkBtn.addEventListener('click', () => {
            if (extra === need) {
              api.win(fr ? 'Miam ! 10 + 4 = 14 ! Tu es une chef pâtissière des nombres !' : 'Yum! 10 + 4 = 14! You are a master Ten-Frame Baker!');
            } else {
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? `Tu as ${10 + extra} cupcakes pour l’instant. On en veut ${r.target} !` : `Right now you have ${10 + extra}. We want ${r.target}!`;
            }
          });

          visual.append(trays, eq);
          api.root.append(banner, visual, checkBtn, fb);
          drawTeen();
        }
      }
      render();
    }
  });

  // Puzzle 16: Number-Line Frog Hop
  register({
    num: 16,
    cat: 'math',
    emoji: '🐸',
    title: 'Number-Line Frog Hop',
    titleFr: 'Sauts de Grenouille sur les Nombres',
    skill: 'Addition & Subtraction',
    skillFr: 'Addition & Soustraction',
    desc: 'Hop Freddy the Frog forward and backward on lily pads to catch the golden fly!',
    descFr: 'Fais sauter la grenouille en avant ou en arrière sur les nénuphars numérotés !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        { start: 6, delta: 3, target: 9, prompt: fr ? 'La grenouille est sur le 6 et saute de 3 nénuphars en avant (6 + 3). Où arrive-t-elle ?' : 'Freddy starts on 6 and hops 3 pads forward (6 + 3). Tap where Freddy lands!' },
        { start: 5, delta: 4, target: 9, prompt: fr ? 'La grenouille est sur le 5 et saute de 4 nénuphars en avant (5 + 4). Appuie sur le bon numéro !' : 'Freddy is on 5 and hops 4 pads forward (5 + 4). Tap the landing pad!' },
        { start: 11, delta: -3, target: 8, prompt: fr ? 'Saut en arrière ! La grenouille part du 11 et recule de 3 nénuphars (11 − 3). Où arrive-t-elle ?' : 'Subtraction hop! Freddy starts on 11 and hops BACK 3 pads (11 − 3). Where does he land?' }
      ];
      let idx = 0;

      function render() {
        const r = rounds[idx];
        let frogPos = r.start;
        let animating = false;
        api.setPrompt(r.prompt);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Mare ${idx + 1} sur ${rounds.length}` : `Pond ${idx + 1} of ${rounds.length}` }),
          api.el('div', { text: r.prompt })
        ]);
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur le nénuphar d’arrivée ci-dessous !' : 'Tap a numbered lily pad below!' });

        const pond = api.el('div', { class: 'visual-box', style: 'background:linear-gradient(180deg,#e4f7ff,#d5f5ef);' });
        const pads = api.el('div', { class: 'slot-row', style: 'gap:6px;' });

        function drawPond() {
          pads.innerHTML = '';
          for (let n = 0; n <= 13; n++) {
            const isFrog = n === frogPos;
            const btn = api.el('button', {
              type: 'button',
              class: 'choice-btn',
              style: `min-width:52px;min-height:64px;padding:6px;border-radius:50%;font-size:1.1rem;${isFrog ? 'background:#d8ffec;border-color:#1fd196;transform:scale(1.1);' : 'background:#ffffff;'}`
            }, [
              api.el('span', { text: isFrog ? '🐸' : '🍃', style: 'font-size:1.15rem;' }),
              api.el('span', { text: String(n) })
            ]);
            btn.addEventListener('click', () => {
              if (animating) return;
              if (n === r.target) {
                animating = true;
                btn.classList.add('correct');
                const stepDir = r.delta > 0 ? 1 : -1;
                let hopsLeft = Math.abs(r.delta);
                const iv = setInterval(() => {
                  frogPos += stepDir;
                  hopsLeft--;
                  api.sfx.boing();
                  drawPond();
                  if (hopsLeft <= 0) {
                    clearInterval(iv);
                    fb.className = 'feedback-bar success';
                    fb.textContent = `🎉 CROA ! ${r.start} ${r.delta > 0 ? '+' : '−'} ${Math.abs(r.delta)} = ${r.target} !`;
                    setTimeout(() => {
                      idx++;
                      if (idx >= rounds.length) api.win(fr ? 'Croa-croa ! Tu as réussi tous les sauts d’addition et de soustraction !' : 'Ribbit! You hopped across every addition and subtraction lily pad!');
                      else render();
                    }, 1000);
                  }
                }, 320);
              } else {
                btn.classList.add('wrong');
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr
                  ? `Compte ${Math.abs(r.delta)} nénuphars ${r.delta > 0 ? 'en avant (vers la droite)' : 'en arrière (vers la gauche)'} à partir du ${r.start} !`
                  : `Count ${Math.abs(r.delta)} pads ${r.delta > 0 ? 'forward (right)' : 'backward (left)'} from ${r.start}!`;
                setTimeout(() => btn.classList.remove('wrong'), 420);
              }
            });
            pads.appendChild(btn);
          }
        }

        pond.append(pads);
        api.root.append(banner, pond, fb);
        drawPond();
      }
      render();
    }
  });

  // Puzzle 17: Skip-Count Stepping Stones
  register({
    num: 17,
    cat: 'math',
    emoji: '🍒',
    title: 'Skip-Count Stepping Stones',
    titleFr: 'Pierres de Comptage (2 en 2, 5 en 5)',
    skill: 'Skip-Counting',
    skillFr: 'Compter par sauts',
    desc: 'Fill in the missing stepping stones by counting by 2s, 5s, and 10s!',
    descFr: 'Complète les pierres manquantes pour traverser la rivière en comptant de 2 en 2, 5 en 5 et 10 en 10 !',
    mount(api) {
      const fr = api.isFr;
      const levels = [
        { name: fr ? 'De 2 en 2 🍒' : 'Count by 2s 🍒', seq: [2, 4, 6, null, 10, null], ans: [8, 12], choices: [7, 8, 9, 12] },
        { name: fr ? 'De 5 en 5 ✋' : 'Count by 5s ✋', seq: [5, 10, null, 20, 25, null], ans: [15, 30], choices: [12, 15, 28, 30] },
        { name: fr ? 'De 10 en 10 ⭐' : 'Count by 10s ⭐', seq: [10, 20, null, 40, null, 60], ans: [30, 50], choices: [25, 30, 45, 50] }
      ];
      let lIdx = 0;

      function render() {
        const lv = levels[lIdx];
        const filled = [...lv.seq];
        let ansPtr = 0;
        api.setPrompt(fr ? `${lv.name} ! Appuie sur les nombres manquants dans l’ordre !` : `${lv.name}! Tap the missing stone numbers in order!`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Rivière ${lIdx + 1} sur ${levels.length} : ${lv.name}` : `River ${lIdx + 1} of ${levels.length}: ${lv.name}` }),
          api.el('div', { text: fr ? 'Appuie sur le bon nombre pour poser la pierre lumineuse !' : 'Tap the right number to fill the glowing empty stone!' })
        ]);
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Chante la suite à voix haute en traversant !' : 'Chant the pattern aloud as you cross!' });
        const stonesRow = api.el('div', { class: 'slot-row' });
        const choicesRow = api.el('div', { class: 'choice-row' });

        function draw() {
          stonesRow.innerHTML = '';
          let firstNullSeen = false;
          filled.forEach((v) => {
            const isNext = v === null && !firstNullSeen;
            if (isNext) firstNullSeen = true;
            stonesRow.appendChild(api.el('div', {
              class: 'drop-slot' + (v !== null ? ' filled' : isNext ? ' highlight' : ''),
              style: 'min-width:74px;min-height:74px;border-radius:50%;font-size:1.55rem;'
            }, [v !== null ? String(v) : '?']));
          });

          choicesRow.innerHTML = '';
          lv.choices.forEach((c) => {
            const used = filled.includes(c);
            const btn = api.el('button', {
              type: 'button',
              class: 'choice-btn' + (used ? ' dimmed' : ''),
              style: 'min-width:86px;min-height:74px;font-size:1.6rem;'
            }, [String(c)]);
            btn.disabled = used;
            btn.addEventListener('click', () => {
              if (c === lv.ans[ansPtr]) {
                const slotIdx = filled.indexOf(null);
                filled[slotIdx] = c;
                ansPtr++;
                api.sfx.step();
                fb.className = 'feedback-bar success';
                fb.textContent = fr ? `🎉 Super ! ${c} complète la suite !` : `🎉 Nice! ${c} fits the pattern!`;
                draw();
                if (ansPtr >= lv.ans.length) {
                  setTimeout(() => {
                    lIdx++;
                    if (lIdx >= levels.length) api.win(fr ? 'Bravo ! Tu as traversé toutes les rivières de 2 en 2, 5 en 5 et 10 en 10 !' : 'Splash-free crossing! You skip-counted by 2s, 5s, and 10s!');
                    else render();
                  }, 900);
                }
              } else {
                btn.classList.add('wrong');
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? `Pas ${c} ! Relis les pierres juste avant pour entendre la suite.` : `Not ${c}! Chant the stones before the blank to hear what comes next.`;
                setTimeout(() => btn.classList.remove('wrong'), 420);
              }
            });
            choicesRow.appendChild(btn);
          });
        }

        api.root.append(banner, api.el('div', { class: 'visual-box' }, [stonesRow]), choicesRow, fb);
        draw();
      }
      render();
    }
  });

  // Puzzle 18: Fair-Share Picnic
  register({
    num: 18,
    cat: 'math',
    emoji: '🍕',
    title: 'Fair-Share Picnic',
    titleFr: 'Le Pique-Nique Équitable',
    skill: 'Sharing & Fractions',
    skillFr: 'Partage & Fractions',
    desc: 'Share strawberries and cookies equally among friends—and slice a pizza into fair halves!',
    descFr: 'Partage les fraises et biscuits équitablement entre les amis, puis coupe une pizza en 4 parts égales !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        { type: 'share', item: '🍓', name: fr ? 'fraises' : 'strawberries', total: 6, friends: fr ? ['🧸 Ours', '🐰 Lapin'] : ['🧸 Bear', '🐰 Bunny'] },
        { type: 'share', item: '🍪', name: fr ? 'biscuits' : 'cookies', total: 9, friends: fr ? ['🧸 Ours', '🐰 Lapin', '🦊 Renard'] : ['🧸 Bear', '🐰 Bunny', '🦊 Fox'] },
        { type: 'pizza', prompt: fr ? 'Dernier défi ! Choisis la pizza coupée en 4 parts ÉGALES pour les 4 amis !' : 'Final Picnic Challenge! Tap the right slicer button to share 1 whole pizza fairly between 4 friends!' }
      ];
      let idx = 0;

      function render() {
        const r = rounds[idx];
        api.root.innerHTML = '';

        if (r.type === 'share') {
          let basket = r.total;
          const plates = r.friends.map(() => 0);
          const prompt = fr
            ? `Partage ${r.total} ${r.name} pour que chaque ami ait le MÊME nombre ! Appuie sur une assiette pour donner 1 ${r.item}.`
            : `Share ${r.total} ${r.name} fairly so every friend gets the SAME number! Tap a plate to give 1 ${r.item}.`;
          api.setPrompt(prompt);

          const banner = api.el('div', { class: 'prompt-banner' }, [
            api.el('div', { class: 'round-pill', text: fr ? `Pique-nique ${idx + 1} sur ${rounds.length}` : `Picnic ${idx + 1} of ${rounds.length}` }),
            api.el('div', { text: prompt })
          ]);
          const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Donne un à chacun à tour de rôle !' : 'Give one to each friend in turns!' });
          const basketEl = api.el('div', { class: 'visual-box' });
          const platesRow = api.el('div', { class: 'choice-row' });

          function draw() {
            basketEl.innerHTML = '';
            basketEl.append(
              api.el('div', { text: fr ? `🧺 Panier (${basket} restants)` : `🧺 Picnic Basket (${basket} left)`, style: 'font-family:Fredoka,sans-serif;font-weight:700;color:var(--purple-dark);' }),
              api.el('div', { text: basket > 0 ? r.item.repeat(basket) : (fr ? 'Panier vide ! Tout est partagé !' : 'Empty! All shared!'), style: 'font-size:2rem;letter-spacing:6px;' })
            );

            platesRow.innerHTML = '';
            r.friends.forEach((friend, fi) => {
              const card = api.el('button', {
                type: 'button',
                class: 'choice-btn',
                style: 'min-width:170px;min-height:118px;'
              }, [
                api.el('div', { text: friend, style: 'font-size:1.1rem;' }),
                api.el('div', { text: plates[fi] > 0 ? r.item.repeat(plates[fi]) : (fr ? '(vide)' : '(empty)'), style: 'font-size:1.5rem;' }),
                api.el('div', { text: fr ? `${plates[fi]} dans l’assiette` : `${plates[fi]} on plate`, style: 'font-size:0.85rem;color:var(--ink-soft);' })
              ]);
              card.addEventListener('click', () => {
                if (basket > 0) {
                  basket--;
                  plates[fi]++;
                  api.sfx.pop();
                  draw();
                  if (basket === 0) {
                    const equal = plates.every((n) => n === plates[0]);
                    if (equal) {
                      api.sfx.step();
                      fb.className = 'feedback-bar success';
                      fb.textContent = fr ? `🎉 Partage parfait ! Chacun a ${plates[0]} ${r.name} !` : `🎉 Fair share! Each friend got ${plates[0]} ${r.name}!`;
                      setTimeout(() => { idx++; render(); }, 1100);
                    } else {
                      api.sfx.wrong();
                      fb.className = 'feedback-bar try';
                      fb.textContent = fr ? 'Oups, les assiettes ne sont pas égales ! Appuie sur Vider les assiettes et réessaie !' : 'Hmm, the plates are not equal! Tap Reset Basket and try one-for-you, one-for-you!';
                    }
                  }
                }
              });
              platesRow.appendChild(card);
            });
          }

          const resetBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🔄 Remettre dans le panier' : '🔄 Reset Basket' });
          resetBtn.addEventListener('click', () => {
            basket = r.total;
            for (let i = 0; i < plates.length; i++) plates[i] = 0;
            draw();
          });

          api.root.append(banner, basketEl, platesRow, resetBtn, fb);
          draw();
        } else {
          api.setPrompt(r.prompt);
          const banner = api.el('div', { class: 'prompt-banner' }, [
            api.el('div', { class: 'round-pill', text: fr ? `Pique-nique ${idx + 1} sur ${rounds.length} : Parts de Pizza` : `Picnic ${idx + 1} of ${rounds.length}: Fair Pizza Slices` }),
            api.el('div', { text: r.prompt })
          ]);
          const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Choisis la pizza coupée en 4 quarts ÉGAUX !' : 'Pick the pizza cut into 4 EQUAL quarters!' });
          const row = api.el('div', { class: 'choice-row' });

          const cuts = [
            {
              label: fr ? '2 Moitiés' : '2 Halves',
              ok: false,
              svg: `<circle cx="60" cy="60" r="50" fill="#ffd166" stroke="#d97706" stroke-width="5"/><line x1="60" y1="10" x2="60" y2="110" stroke="#fff" stroke-width="4"/>`
            },
            {
              label: fr ? '4 Quarts Égaux' : '4 Equal Quarters',
              ok: true,
              svg: `<circle cx="60" cy="60" r="50" fill="#ffd166" stroke="#d97706" stroke-width="5"/><line x1="60" y1="10" x2="60" y2="110" stroke="#fff" stroke-width="4"/><line x1="10" y1="60" x2="110" y2="60" stroke="#fff" stroke-width="4"/>`
            },
            {
              label: fr ? '4 Parts Inégales' : '4 Unequal Pieces',
              ok: false,
              svg: `<circle cx="60" cy="60" r="50" fill="#ffd166" stroke="#d97706" stroke-width="5"/><line x1="32" y1="18" x2="32" y2="102" stroke="#fff" stroke-width="4"/><line x1="12" y1="78" x2="108" y2="78" stroke="#fff" stroke-width="4"/>`
            }
          ];

          cuts.forEach((c) => {
            const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:165px;padding:14px;' });
            btn.innerHTML = `<svg viewBox="0 0 120 120" width="96" height="96">${c.svg}</svg><span class="label">${c.label}</span>`;
            btn.addEventListener('click', () => {
              if (c.ok) {
                btn.classList.add('correct');
                api.win(fr ? 'Miam ! Quel beau pique-nique équitable ! Tout le monde a la même part !' : 'Yummy fair picnic! Everyone got an equal share and an equal quarter of pizza!');
              } else {
                btn.classList.add('wrong');
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? 'Vérifie qu’il y a 4 parts ET qu’elles sont toutes de la même taille !' : 'Check that there are 4 slices AND that all 4 slices are the exact same size!';
                setTimeout(() => btn.classList.remove('wrong'), 420);
              }
            });
            row.appendChild(btn);
          });

          api.root.append(banner, row, fb);
        }
      }
      render();
    }
  });

  // Puzzle 19: Growing-Pattern Caterpillar
  register({
    num: 19,
    cat: 'math',
    emoji: '🐛',
    title: 'Growing-Pattern Caterpillar',
    titleFr: 'La Chenille des Suites Logiques',
    skill: 'Pattern Reasoning',
    skillFr: 'Suites & Motifs',
    desc: 'Complete AB, AAB, ABC, and growing-tower patterns on the musical caterpillar!',
    descFr: 'Complète les suites AAB, ABC et les tours qui grandissent sur la chenille musicale !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        { name: fr ? 'Suite AAB' : 'AAB Pattern', seq: ['🌸', '🌸', '🍀', '🌸', '🌸', '🍀', '🌸', '🌸'], ans: '🍀', choices: ['🌸', '🍀', '⭐'] },
        { name: fr ? 'Suite ABC' : 'ABC Pattern', seq: ['⭐', '🌙', '☀️', '⭐', '🌙', '☀️', '⭐'], ans: '🌙', choices: ['⭐', '🌙', '☀️'] },
        { name: fr ? 'Tours qui grandissent (+1)' : 'Growing Towers (+1)', seq: ['1️⃣ 🧱', '2️⃣ 🧱🧱', '3️⃣ 🧱🧱🧱'], ans: '4️⃣ 🧱🧱🧱🧱', choices: ['2️⃣ 🧱🧱', '4️⃣ 🧱🧱🧱🧱', '5️⃣ 🧱🧱🧱🧱🧱'] }
      ];
      let idx = 0;

      function render() {
        const r = rounds[idx];
        api.setPrompt(fr ? `${r.name} ! Qu’est-ce qui vient juste après sur la chenille ?` : `${r.name}! What comes next on the caterpillar?`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Suite ${idx + 1} sur ${rounds.length} : ${r.name}` : `Pattern ${idx + 1} of ${rounds.length}: ${r.name}` }),
          api.el('div', { text: fr ? 'Appuie sur ce qui vient ENSUITE dans la suite !' : 'Tap what comes NEXT in the pattern!' })
        ]);

        const visual = api.el('div', { class: 'visual-box' });
        const catRow = api.el('div', { class: 'slot-row', style: 'gap:6px;' });
        catRow.appendChild(api.el('div', { text: '🐛', style: 'font-size:2.2rem;' }));
        r.seq.forEach((s) => {
          catRow.appendChild(api.el('div', {
            class: 'drop-slot filled',
            style: 'min-width:56px;min-height:56px;padding:6px 10px;font-size:1.35rem;border-radius:16px;'
          }, [s]));
        });
        catRow.appendChild(api.el('div', {
          class: 'drop-slot highlight',
          style: 'min-width:60px;min-height:60px;font-size:1.6rem;border-radius:16px;'
        }, ['?']));

        const chimeBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🎵 Écouter le rythme' : '🎵 Hear Pattern Rhythm' });
        chimeBtn.addEventListener('click', () => {
          const uniq = [...new Set(r.seq)];
          const notes = [440, 554.37, 659.25, 783.99];
          r.seq.forEach((item, i) => {
            setTimeout(() => api.sfx.note(notes[uniq.indexOf(item) % notes.length]), i * 260);
          });
        });

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Dis la suite à voix haute ou écoute le rythme musical !' : 'Say the pattern out loud or tap Hear Pattern Rhythm!' });
        const row = api.el('div', { class: 'choice-row' });

        r.choices.forEach((c) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:110px;min-height:78px;font-size:1.45rem;' }, [c]);
          btn.addEventListener('click', () => {
            if (c === r.ans) {
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? `🎉 Oui ! ${c} complète la ${r.name} !` : `🎉 Yes! ${c} completes the ${r.name}!`;
              setTimeout(() => {
                idx++;
                if (idx >= rounds.length) api.win(fr ? 'Championne des suites logiques ! La chenille musicale est complète !' : 'Pattern superstar! The musical caterpillar is complete!');
                else render();
              }, 950);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? 'Relis de gauche à droite pour entendre ce qui se répète !' : 'Say the sequence from left to right and listen for what repeats!';
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        visual.append(catRow, chimeBtn);
        api.root.append(banner, visual, row, fb);
      }
      render();
    }
  });

  // Puzzle 20: Subitizing Firefly Flash
  register({
    num: 20,
    cat: 'math',
    emoji: '✨',
    title: 'Subitizing Firefly Flash',
    titleFr: 'Le Bocal aux Lucioles',
    skill: 'Instant Quantity',
    skillFr: 'Quantité éclair',
    desc: 'Peek at the glowing firefly jar for 2 seconds and spot how many blinked—without counting one by one!',
    descFr: 'Observe les lucioles 2 secondes et devine combien ont brillé en un clin d’œil !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        { count: 4, pts: [[90, 80], [170, 80], [90, 150], [170, 150]] },
        { count: 6, pts: [[80, 75], [130, 75], [180, 75], [80, 150], [130, 150], [180, 150]] },
        { count: 7, pts: [[70, 75], [115, 75], [160, 75], [205, 75], [90, 150], [135, 150], [180, 150]] }
      ];
      let idx = 0;
      let timer = null;
      api.onCleanup(() => clearTimeout(timer));

      function render() {
        const r = rounds[idx];
        let visible = true;
        api.setPrompt(fr ? 'Regarde bien les lucioles ! Combien de lucioles ont brillé dans le bocal ?' : 'Watch the glowing fireflies! How many fireflies blinked in the jar?');
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Bocal ${idx + 1} sur ${rounds.length}` : `Jar ${idx + 1} of ${rounds.length}` }),
          api.el('div', { text: fr ? 'Observe le bocal, puis appuie sur le nombre de lucioles !' : 'Watch the firefly jar, then tap how many fireflies you saw!' })
        ]);
        const jarWrap = api.el('div', { class: 'visual-box', style: 'background:linear-gradient(180deg,#201a42,#352b6b);border-color:#6858b8;' });
        const svgBox = api.el('div');
        const peekBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '👀 Revoir encore' : '👀 Peek Again' });
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Repère vite le groupe — ou appuie sur Revoir !' : 'Spot the group quickly—or tap Peek Again anytime!' });

        function drawJar() {
          const dots = visible
            ? r.pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#ffe047" opacity="0.35"/><circle cx="${x}" cy="${y}" r="8" fill="#fff4a3"/>`).join('')
            : `<text x="135" y="122" text-anchor="middle" fill="#c7beff" font-family="Fredoka,sans-serif" font-size="20">${fr ? 'Cachées ! ✨' : 'Fireflies hid! ✨'}</text>`;
          svgBox.innerHTML = `
            <svg viewBox="0 0 270 210" width="250" height="194">
              <rect x="75" y="10" width="120" height="22" rx="8" fill="#c0925b" />
              <rect x="35" y="30" width="200" height="168" rx="34" fill="#2d255e" stroke="#9d8df2" stroke-width="4" />
              ${dots}
            </svg>
          `;
        }

        function flash() {
          clearTimeout(timer);
          visible = true;
          drawJar();
          timer = setTimeout(() => { visible = false; drawJar(); }, 2300);
        }

        peekBtn.addEventListener('click', () => { api.sfx.pop(); flash(); });

        const row = api.el('div', { class: 'choice-row' });
        [3, 4, 5, 6, 7, 8].forEach((n) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:74px;min-height:74px;font-size:1.75rem;' }, [String(n)]);
          btn.addEventListener('click', () => {
            if (n === r.count) {
              clearTimeout(timer);
              visible = true;
              drawJar();
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? `✨ Œil de lynx ! Exactement ${r.count} lucioles !` : `✨ Fast eyes! Exactly ${r.count} fireflies!`;
              setTimeout(() => {
                idx++;
                if (idx >= rounds.length) api.win(fr ? 'Bravo ! Tu reconnais les quantités en un clin d’œil !' : 'Lightning-fast subitizing! You spotted every firefly cluster!');
                else render();
              }, 950);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? 'Presque ! Appuie sur 👀 Revoir et regarde la rangée du haut + celle du bas !' : 'Close! Tap 👀 Peek Again and look at the top row + bottom row!';
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        jarWrap.append(svgBox, peekBtn);
        api.root.append(banner, jarWrap, row, fb);
        flash();
      }
      render();
    }
  });

  // Puzzle 21: Sticker & Coin Shop
  register({
    num: 21,
    cat: 'math',
    emoji: '🪙',
    title: 'Sticker & Coin Shop',
    titleFr: 'La Boutique d’Autocollants',
    skill: 'Counting Coins',
    skillFr: 'Compter la monnaie',
    desc: 'Pay exact amounts for magical stickers using 1¢, 5¢, and 10¢ coins!',
    descFr: 'Paie le prix exact pour acheter des autocollants magiques avec 1 €, 5 € et 10 € !',
    mount(api) {
      const fr = api.isFr;
      const unit = fr ? '€' : '¢';
      const items = [
        { emoji: '🌈', name: fr ? 'Autocollant Arc-en-ciel' : 'Rainbow Sticker', price: 7 },
        { emoji: '🦄', name: fr ? 'Autocollant Licorne' : 'Unicorn Sticker', price: 12 },
        { emoji: '🚀', name: fr ? 'Autocollant Fusée' : 'Rocket Sticker', price: 15 }
      ];
      let idx = 0;

      function render() {
        const item = items[idx];
        let paid = [];
        api.setPrompt(fr
          ? `Achète ${item.name} pour ${item.price} euros ! Appuie sur les pièces pour faire exactement ${item.price}.`
          : `Buy the ${item.name} for ${item.price} cents! Tap coins to add up to ${item.price}.`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Autocollant ${idx + 1} sur ${items.length}` : `Sticker ${idx + 1} of ${items.length}` }),
          api.el('div', { text: fr ? `Achète ${item.emoji} ${item.name} pour ${item.price} ${unit} !` : `Buy ${item.emoji} ${item.name} for ${item.price}${unit}!` })
        ]);

        const tray = api.el('div', { class: 'visual-box' });
        const totalEl = api.el('div', { style: 'font-family:Fredoka,sans-serif;font-size:1.7rem;color:var(--purple-dark);' });
        const coinsList = api.el('div', { class: 'slot-row', style: 'min-height:54px;' });
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? `Appuie sur 1 ${unit}, 5 ${unit} ou 10 ${unit} ci-dessous pour payer !` : 'Tap 1¢, 5¢, or 10¢ coins below to pay!' });

        function drawTray() {
          const sum = paid.reduce((a, b) => a + b, 0);
          totalEl.textContent = fr ? `Payé : ${sum} €  /  Prix : ${item.price} €` : `Paid: ${sum}¢  /  Price: ${item.price}¢`;
          coinsList.innerHTML = '';
          if (paid.length === 0) {
            coinsList.textContent = fr ? 'Le plateau est vide' : 'Checkout tray is empty';
          } else {
            paid.forEach((v, ci) => {
              const chip = api.el('button', {
                type: 'button',
                class: 'icon-btn',
                text: `${v}${unit} ✕`,
                style: 'background:#fff4cc;border-color:#ffb800;color:#8c5100;'
              });
              chip.addEventListener('click', () => { paid.splice(ci, 1); api.sfx.click(); drawTray(); });
              coinsList.appendChild(chip);
            });
          }
        }

        const coinRow = api.el('div', { class: 'choice-row' });
        [
          { val: 1, label: fr ? 'Pièce 1 €' : '1¢ Penny', bg: '#ffe7d6', border: '#d97b43' },
          { val: 5, label: fr ? 'Billet 5 €' : '5¢ Nickel', bg: '#eef2f7', border: '#8b99ab' },
          { val: 10, label: fr ? 'Billet 10 €' : '10¢ Dime', bg: '#fff5cc', border: '#e5a400' }
        ].forEach((c) => {
          const btn = api.el('button', {
            type: 'button',
            class: 'choice-btn',
            style: `background:${c.bg};border-color:${c.border};min-width:118px;border-radius:999px;`
          }, [
            api.el('span', { text: `${c.val}${unit}`, style: 'font-size:1.6rem;' }),
            api.el('span', { class: 'label', text: c.label })
          ]);
          btn.addEventListener('click', () => {
            if (paid.length < 15) { paid.push(c.val); api.sfx.pop(); drawTray(); }
          });
          coinRow.appendChild(btn);
        });

        const buyBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? `🛍️ Acheter ${item.emoji} !` : `🛍️ Buy ${item.emoji}!` });
        buyBtn.addEventListener('click', () => {
          const sum = paid.reduce((a, b) => a + b, 0);
          if (sum === item.price) {
            api.sfx.step();
            fb.className = 'feedback-bar success';
            fb.textContent = fr ? `🎉 Dling ! Tu as acheté ${item.name} au prix exact (${item.price} €) !` : `🎉 Cha-ching! You bought the ${item.name} for exact change (${item.price}¢)!`;
            setTimeout(() => {
              idx++;
              if (idx >= items.length) api.win(fr ? 'Super marchande ! Tu as collectionné les 3 autocollants magiques !' : 'Super shopper! You collected all 3 magical stickers!');
              else render();
            }, 1050);
          } else {
            api.sfx.wrong();
            fb.className = 'feedback-bar try';
            fb.textContent = sum < item.price
              ? (fr ? `Tu as ${sum} € — il manque encore ${item.price - sum} € !` : `You have ${sum}¢—you need ${item.price - sum}¢ more!`)
              : (fr ? `Oups, ${sum} € c’est trop ! Appuie sur une pièce du plateau pour la reprendre.` : `Oops, ${sum}¢ is too much! Tap a coin in the tray to take it back.`);
          }
        });

        tray.append(api.el('div', { text: item.emoji, style: 'font-size:3.6rem;' }), totalEl, coinsList);
        api.root.append(banner, tray, coinRow, buyBtn, fb);
        drawTray();
      }
      render();
    }
  });

  // Puzzle 22: Clock-Tower Daily Helper
  register({
    num: 22,
    cat: 'math',
    emoji: '🕒',
    title: 'Clock-Tower Daily Helper',
    titleFr: 'L’Horloge de la Journée',
    skill: 'Telling Time',
    skillFr: 'Lire l’heure',
    desc: 'Read analog clocks to the hour and half-hour, then set Storytime to 8:30!',
    descFr: 'Lis l’heure pile et la demi-heure, puis règle l’horloge sur 8h30 pour l’heure du conte !',
    mount(api) {
      const fr = api.isFr;
      function clockSVG(hour, min, size = 120) {
        const minAngle = min * 6;
        const hrAngle = ((hour % 12) + min / 60) * 30;
        let ticks = '';
        for (let i = 1; i <= 12; i++) {
          const a = (i * 30 - 90) * (Math.PI / 180);
          const x = 60 + Math.cos(a) * 42;
          const y = 60 + Math.sin(a) * 42 + 4;
          ticks += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" font-family="Fredoka,sans-serif" fill="#34254d">${i}</text>`;
        }
        return `
          <svg viewBox="0 0 120 120" width="${size}" height="${size}">
            <circle cx="60" cy="60" r="54" fill="#ffffff" stroke="#7c4dff" stroke-width="5"/>
            ${ticks}
            <line x1="60" y1="60" x2="60" y2="33" stroke="#ff5fa2" stroke-width="5" stroke-linecap="round" transform="rotate(${hrAngle} 60 60)"/>
            <line x1="60" y1="60" x2="60" y2="21" stroke="#389bff" stroke-width="3.5" stroke-linecap="round" transform="rotate(${minAngle} 60 60)"/>
            <circle cx="60" cy="60" r="4.5" fill="#34254d"/>
          </svg>
        `;
      }

      const sep = fr ? 'h' : ':';
      const rounds = [
        { mode: 'pick', prompt: fr ? '🥞 Le petit-déjeuner est à 7h00 (sept heures) ! Appuie sur l’horloge qui indique 7h00.' : '🥞 Breakfast is at 7:00 (seven o’clock)! Tap the clock that shows 7:00.', ans: `7${sep}00`, opts: [[7, 0], [12, 0], [3, 0]] },
        { mode: 'pick', prompt: fr ? '🛝 Le goûter au parc est à 3h30 (trois heures et demie) ! Appuie sur 3h30.' : '🛝 Park playtime is at 3:30 (half past three)! Tap the clock that shows 3:30.', ans: `3${sep}30`, opts: [[3, 0], [3, 30], [6, 30]] },
        { mode: 'set', prompt: fr ? '📖 Règle la grande horloge sur l’heure des histoires : 8h30 !' : '📖 Set the big clock to Storytime: 8:30 (half past eight)!', targetH: 8, targetM: 30 }
      ];
      let idx = 0;

      function render() {
        const r = rounds[idx];
        api.setPrompt(r.prompt);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Horloge ${idx + 1} sur ${rounds.length}` : `Clock ${idx + 1} of ${rounds.length}` }),
          api.el('div', { text: r.prompt })
        ]);
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Petite aiguille rose = Heures, Grande aiguille bleue = Minutes !' : 'Pink short hand = Hour, Blue long hand = Minutes!' });

        if (r.mode === 'pick') {
          const row = api.el('div', { class: 'choice-row' });
          r.opts.forEach(([h, m]) => {
            const label = `${h}${sep}${m === 0 ? '00' : '30'}`;
            const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'padding:14px;min-width:148px;' });
            btn.innerHTML = clockSVG(h, m, 118);
            btn.addEventListener('click', () => {
              if (label === r.ans) {
                btn.classList.add('correct');
                api.sfx.step();
                fb.className = 'feedback-bar success';
                fb.textContent = fr ? `⏰ Ding-dong ! Cette horloge montre bien ${r.ans} !` : `⏰ Ding-dong! That clock shows ${r.ans}!`;
                setTimeout(() => { idx++; render(); }, 1000);
              } else {
                btn.classList.add('wrong');
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? `Celle-là indique ${label}. Regarde où pointe la petite aiguille rose !` : `That clock shows ${label}. Look for the pink hour hand pointing to ${r.ans.split(sep)[0]}!`;
                setTimeout(() => btn.classList.remove('wrong'), 420);
              }
            });
            row.appendChild(btn);
          });
          api.root.append(banner, row, fb);
        } else {
          let totalHalfHours = 12;
          const box = api.el('div', { class: 'visual-box' });
          const svgHolder = api.el('div');
          const digital = api.el('div', { style: 'font-family:Fredoka,sans-serif;font-size:1.7rem;color:var(--purple-dark);' });

          function getHM() {
            const h = Math.floor(totalHalfHours / 2) % 12 || 12;
            const m = (totalHalfHours % 2) * 30;
            return [h, m];
          }
          function drawSet() {
            const [h, m] = getHM();
            svgHolder.innerHTML = clockSVG(h, m, 175);
            digital.textContent = (fr ? 'Il est : ' : 'Clock says: ') + `${h}${sep}${m === 0 ? '00' : '30'}`;
          }

          const backBtn = api.el('button', { type: 'button', class: 'choice-btn', text: '⏪ −30 min' });
          const fwdBtn = api.el('button', { type: 'button', class: 'choice-btn', text: '⏩ +30 min' });
          const checkBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '⏰ Vérifier l’heure !' : '⏰ Check Storytime!' });

          backBtn.addEventListener('click', () => { totalHalfHours = (totalHalfHours + 23) % 24; api.sfx.click(); drawSet(); });
          fwdBtn.addEventListener('click', () => { totalHalfHours = (totalHalfHours + 1) % 24; api.sfx.pop(); drawSet(); });
          checkBtn.addEventListener('click', () => {
            const [h, m] = getHM();
            if (h === r.targetH && m === r.targetM) {
              api.win(fr ? 'Ding-dong ! 8h30 — C’est l’heure des histoires ! Bravo pour l’horloge !' : 'Ding-dong! 8:30 — Time for Storytime! You are a Clock-Tower Master!');
            } else {
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? `Il est ${h}h${m === 0 ? '00' : '30'}. Avance les aiguilles jusqu’à 8h30 !` : `Right now it is ${h}:${m === 0 ? '00' : '30'}. Move the hands until it says 8:30!`;
            }
          });

          box.append(svgHolder, digital);
          api.root.append(banner, box, api.el('div', { class: 'choice-row' }, [backBtn, fwdBtn, checkBtn]), fb);
          drawSet();
        }
      }
      render();
    }
  });
})();
