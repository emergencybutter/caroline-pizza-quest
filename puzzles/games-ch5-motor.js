// Chapter 5: Fine Motor Skills, Coordination & Rhythm (Puzzles 31–34) — Bilingual EN / FR
(() => {
  const { register } = window.PG;

  // Puzzle 31: Constellation Connect-the-Dots
  register({
    num: 31,
    cat: 'motor',
    emoji: '🌌',
    title: 'Constellation Connect-the-Dots',
    titleFr: 'Constellations à Relier',
    skill: 'Sequencing & Control',
    skillFr: 'Points à relier',
    desc: 'Tap twinkling stars in order to draw glowing constellations across the night sky!',
    descFr: 'Appuie sur les étoiles dans l’ordre pour dessiner des constellations lumineuses dans le ciel !',
    mount(api) {
      const fr = api.isFr;
      const shapes = [
        {
          name: fr ? 'Couronne d’Étoiles (1 → 7)' : 'Star Crown (1 → 7)',
          revealEmoji: '👑',
          pts: [
            { n: '1', x: 75, y: 180 },
            { n: '2', x: 65, y: 80 },
            { n: '3', x: 140, y: 128 },
            { n: '4', x: 200, y: 55 },
            { n: '5', x: 260, y: 128 },
            { n: '6', x: 335, y: 80 },
            { n: '7', x: 325, y: 180 }
          ]
        },
        {
          name: fr ? 'Voilier de 2 en 2 (2 → 12)' : 'Skip-Count Sailboat (2 → 12)',
          revealEmoji: '⛵',
          pts: [
            { n: '2', x: 200, y: 42 },
            { n: '4', x: 295, y: 150 },
            { n: '6', x: 110, y: 150 },
            { n: '8', x: 80, y: 162 },
            { n: '10', x: 130, y: 205 },
            { n: '12', x: 295, y: 205 }
          ]
        }
      ];
      let sIdx = 0;

      function render() {
        const sh = shapes[sIdx];
        let nextIdx = 0;
        const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];

        api.setPrompt(fr ? `Relie les étoiles dans l’ordre pour révéler la constellation : ${sh.name} !` : `Connect the stars in order to reveal the hidden constellation: ${sh.name}!`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Constellation ${sIdx + 1} sur ${shapes.length} : ${sh.name}` : `Constellation ${sIdx + 1} of ${shapes.length}: ${sh.name}` }),
          api.el('div', { text: fr ? 'Appuie sur chaque étoile brillante dans l’ordre !' : 'Tap each glowing star in order!' })
        ]);
        const sky = api.el('div', { class: 'visual-box', style: 'background:linear-gradient(180deg,#1a173b,#2e2561);border-color:#7463c9;' });
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? `Commence par l’étoile #${sh.pts[0].n} !` : `Tap star #${sh.pts[0].n} to start!` });

        function draw() {
          let lines = '';
          for (let i = 1; i < nextIdx; i++) {
            const a = sh.pts[i - 1], b = sh.pts[i];
            lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#ffe066" stroke-width="5" stroke-linecap="round"/>`;
          }
          if (nextIdx === sh.pts.length) {
            const a = sh.pts[sh.pts.length - 1], b = sh.pts[0];
            lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#ffe066" stroke-width="5" stroke-linecap="round"/>`;
          }

          const stars = sh.pts.map((pt, i) => {
            const done = i < nextIdx;
            const isNext = i === nextIdx;
            return `
              <g data-i="${i}" style="cursor:pointer;">
                <circle cx="${pt.x}" cy="${pt.y}" r="${isNext ? 24 : 20}" fill="${done ? '#1fd196' : isNext ? '#ffb800' : '#4a3d91'}" stroke="#ffffff" stroke-width="3"/>
                <text x="${pt.x}" y="${pt.y + 6}" text-anchor="middle" fill="#ffffff" font-family="Fredoka,sans-serif" font-size="16" font-weight="700">${pt.n}</text>
              </g>
            `;
          }).join('');

          sky.innerHTML = `
            <svg viewBox="0 0 400 240" class="svg-stage" style="max-width:480px;">
              ${lines}
              ${nextIdx === sh.pts.length ? `<text x="200" y="135" text-anchor="middle" font-size="48">${sh.revealEmoji}</text>` : ''}
              ${stars}
            </svg>
          `;

          sky.querySelectorAll('g[data-i]').forEach((g) => {
            g.addEventListener('click', () => {
              const i = parseInt(g.getAttribute('data-i'), 10);
              if (i === nextIdx) {
                api.sfx.note(scale[i % scale.length]);
                nextIdx++;
                draw();
                if (nextIdx === sh.pts.length) {
                  fb.className = 'feedback-bar success';
                  fb.textContent = fr ? `✨ Magique ! Tu as révélé la constellation ${sh.revealEmoji} !` : `✨ Magical! You revealed the ${sh.revealEmoji} constellation!`;
                  setTimeout(() => {
                    sIdx++;
                    if (sIdx >= shapes.length) api.win(fr ? 'Artiste des étoiles ! Tu as dessiné les deux constellations !' : 'Starry night artist! You connected both constellations!');
                    else render();
                  }, 1150);
                } else {
                  fb.className = 'feedback-bar info';
                  fb.textContent = fr ? `Super ! Appuie maintenant sur l’étoile #${sh.pts[nextIdx].n} !` : `Great! Now tap star #${sh.pts[nextIdx].n}!`;
                }
              } else if (i > nextIdx) {
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? `Cherche l’étoile dorée #${sh.pts[nextIdx].n} ensuite !` : `Look for the glowing golden star #${sh.pts[nextIdx].n} next!`;
              }
            });
          });
        }

        api.root.append(banner, sky, fb);
        draw();
      }
      render();
    }
  });

  // Puzzle 32: Rainbow Letter & Number Tracer
  register({
    num: 32,
    cat: 'motor',
    emoji: '🌈',
    title: 'Rainbow Letter & Number Tracer',
    titleFr: 'Tracé Arc-en-Ciel (Lettres & Chiffres)',
    skill: 'Handwriting Control',
    skillFr: 'Graphisme & Écriture',
    desc: 'Trace friendly letters and numbers with a sparkly rainbow brush along the guided dots!',
    descFr: 'Trace les lettres et chiffres avec un pinceau arc-en-ciel le long des points lumineux !',
    mount(api) {
      const fr = api.isFr;
      const shapes = [
        {
          label: fr ? 'Lettre b (comme Bateau ⛵)' : 'Letter b (for Bee 🐝)',
          checkpoints: [[135, 45], [135, 115], [135, 190], [195, 130], [225, 160], [185, 198]],
          guide: (ctx) => {
            ctx.beginPath(); ctx.moveTo(135, 45); ctx.lineTo(135, 200); ctx.stroke();
            ctx.beginPath(); ctx.arc(180, 158, 44, -Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
          }
        },
        {
          label: fr ? 'Lettre S (comme Soleil ☀️)' : 'Letter S (for Sun ☀️)',
          checkpoints: [[225, 65], [160, 50], [135, 92], [185, 128], [228, 165], [170, 202], [130, 185]],
          guide: (ctx) => {
            ctx.beginPath();
            ctx.moveTo(225, 68);
            ctx.bezierCurveTo(185, 30, 118, 60, 142, 102);
            ctx.bezierCurveTo(168, 138, 248, 138, 222, 182);
            ctx.bezierCurveTo(202, 212, 145, 210, 128, 182);
            ctx.stroke();
          }
        },
        {
          label: fr ? 'Chiffre 6 (comme Six ans ! 🎂)' : 'Number 6 (for Six Years Old! 🎂)',
          checkpoints: [[215, 55], [155, 85], [135, 150], [180, 198], [222, 160], [175, 125]],
          guide: (ctx) => {
            ctx.beginPath(); ctx.moveTo(215, 52); ctx.quadraticCurveTo(135, 78, 135, 155); ctx.stroke();
            ctx.beginPath(); ctx.arc(178, 160, 42, 0, Math.PI * 2); ctx.stroke();
          }
        }
      ];
      let idx = 0;

      function render() {
        const sh = shapes[idx];
        const hit = new Set();
        let drawing = false;
        let hue = 0;

        api.setPrompt(fr ? `Trace : ${sh.label} ! Pars du point vert et passe sur toutes les étoiles jaunes !` : `Trace ${sh.label}! Start at the green ladybug dot and paint over every glowing star!`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Tracé ${idx + 1} sur ${shapes.length} : ${sh.label}` : `Tracer ${idx + 1} of ${shapes.length}: ${sh.label}` }),
          api.el('div', { text: fr ? 'Dessine avec ton doigt ou la souris sur le chemin en pointillés !' : 'Draw with your finger or mouse along the dotted road to light up every star!' })
        ]);

        const canvas = api.el('canvas', { class: 'game-canvas', width: '360', height: '245' });
        const ctx = canvas.getContext('2d');
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Pars du point vert pour tracer l’arc-en-ciel !' : 'Start at the green dot and trace the rainbow!' });
        const clearBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🧽 Effacer' : '🧽 Clear Brush' });

        function drawBase() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.save();
          ctx.strokeStyle = '#e5dafc'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          sh.guide(ctx);
          ctx.strokeStyle = '#b49af7'; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
          sh.guide(ctx);
          ctx.restore();

          sh.checkpoints.forEach(([x, y], i) => {
            ctx.beginPath();
            ctx.arc(x, y, 13, 0, Math.PI * 2);
            ctx.fillStyle = hit.has(i) ? '#1fd196' : i === 0 ? '#24d694' : '#ffd86b';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
          });
        }

        function getPos(e) {
          const rect = canvas.getBoundingClientRect();
          return {
            x: ((e.clientX - rect.left) / rect.width) * canvas.width,
            y: ((e.clientY - rect.top) / rect.height) * canvas.height
          };
        }

        function paintAt(pos) {
          hue = (hue + 7) % 360;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 11, 0, Math.PI * 2);
          ctx.fillStyle = `hsl(${hue}, 92%, 62%)`;
          ctx.fill();

          sh.checkpoints.forEach(([cx, cy], i) => {
            if (!hit.has(i) && Math.hypot(pos.x - cx, pos.y - cy) < 28) {
              hit.add(i);
              api.sfx.note(380 + i * 55);
            }
          });

          if (hit.size === sh.checkpoints.length) {
            drawing = false;
            fb.className = 'feedback-bar success';
            fb.textContent = fr ? `🌈 Magnifique ${sh.label} !` : `🌈 Beautiful ${sh.label}!`;
            api.sfx.step();
            setTimeout(() => {
              idx++;
              if (idx >= shapes.length) api.win(fr ? 'Championne d’écriture arc-en-ciel ! Tous tes tracés brillent !' : 'Rainbow handwriting champion! Every letter and number sparkles!');
              else render();
            }, 950);
          }
        }

        canvas.addEventListener('pointerdown', (e) => { drawing = true; canvas.setPointerCapture(e.pointerId); paintAt(getPos(e)); });
        canvas.addEventListener('pointermove', (e) => { if (drawing) paintAt(getPos(e)); });
        canvas.addEventListener('pointerup', () => { drawing = false; });
        clearBtn.addEventListener('click', () => { hit.clear(); drawBase(); });

        api.root.append(banner, canvas, clearBtn, fb);
        drawBase();
      }
      render();
    }
  });

  // Puzzle 33: Musical Rhythm Chime Pad
  register({
    num: 33,
    cat: 'motor',
    emoji: '🎵',
    title: 'Musical Rhythm Chime Pad',
    titleFr: 'Le Xylophone Musical',
    skill: 'Auditory Memory',
    skillFr: 'Mémoire & Rythme',
    desc: 'Listen to the colorful xylophone melody and tap the exact pattern back!',
    descFr: 'Écoute la petite mélodie du xylophone et rejoue les notes dans le même ordre !',
    mount(api) {
      const fr = api.isFr;
      const bars = [
        { id: 0, label: 'Do', emoji: '🐻', color: '#ff5fa2', freq: 261.63 },
        { id: 1, label: 'Ré', emoji: '🦊', color: '#ff9642', freq: 293.66 },
        { id: 2, label: 'Mi', emoji: '🐤', color: '#ffd000', freq: 329.63 },
        { id: 3, label: 'Sol', emoji: '🐸', color: '#1fd196', freq: 392.0 },
        { id: 4, label: 'La', emoji: '🐳', color: '#389bff', freq: 440.0 }
      ];
      const melodies = [[0, 2, 3], [1, 3, 2, 4], [0, 2, 4, 3, 2]];
      let mIdx = 0;
      let userSeq = [];
      let playingDemo = false;
      let timeouts = [];

      api.onCleanup(() => timeouts.forEach(clearTimeout));
      api.root.innerHTML = '';

      const banner = api.el('div', { class: 'prompt-banner' });
      const padRow = api.el('div', { class: 'choice-row' });
      const replayBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🔊 Réécouter la mélodie' : '🔊 Play Melody Again' });
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Regarde et écoute les notes !' : 'Watch and listen to the notes!' });

      const barBtns = bars.map((b) => {
        const btn = api.el('button', {
          type: 'button',
          class: 'choice-btn',
          style: `background:${b.color};color:#fff;border-color:#fff;min-width:96px;min-height:116px;box-shadow:0 6px 0 rgba(0,0,0,0.16);`
        }, [
          api.el('span', { class: 'emoji', text: b.emoji, style: 'font-size:2.2rem;' }),
          api.el('span', { class: 'label', text: b.label })
        ]);
        btn.addEventListener('click', () => {
          if (playingDemo) return;
          flashBar(b.id);
          const target = melodies[mIdx];
          if (b.id === target[userSeq.length]) {
            userSeq.push(b.id);
            fb.className = 'feedback-bar success';
            fb.textContent = fr ? `🎶 Bravo ! (${userSeq.length} sur ${target.length})` : `🎶 Nice! (${userSeq.length} of ${target.length})`;
            if (userSeq.length === target.length) {
              timeouts.push(setTimeout(() => {
                mIdx++;
                if (mIdx >= melodies.length) api.win(fr ? 'Bravo Maestro ! Tu as rejoué les 3 mélodies musicales !' : 'Bravo Maestro! You played back all 3 musical rhythms!');
                else startRound();
              }, 750));
            }
          } else {
            userSeq = [];
            api.sfx.wrong();
            fb.className = 'feedback-bar try';
            fb.textContent = fr ? 'Oups, une autre note ! Réécoute et réessaie !' : 'Oops, different note! Listen once more and try again!';
            timeouts.push(setTimeout(playDemo, 900));
          }
        });
        padRow.appendChild(btn);
        return btn;
      });

      function flashBar(id) {
        api.sfx.note(bars[id].freq);
        const btn = barBtns[id];
        btn.style.transform = 'scale(1.12)';
        btn.style.filter = 'brightness(1.15)';
        timeouts.push(setTimeout(() => { btn.style.transform = ''; btn.style.filter = ''; }, 280));
      }

      function playDemo() {
        timeouts.forEach(clearTimeout);
        timeouts = [];
        playingDemo = true;
        userSeq = [];
        const seq = melodies[mIdx];
        fb.className = 'feedback-bar info';
        fb.textContent = fr ? '👂 Écoute bien...' : '👂 Listen closely...';
        seq.forEach((id, i) => { timeouts.push(setTimeout(() => flashBar(id), 350 + i * 520)); });
        timeouts.push(setTimeout(() => {
          playingDemo = false;
          fb.textContent = fr ? `🎹 À toi ! Rejoue les ${seq.length} notes dans l’ordre !` : `🎹 Your turn! Tap the ${seq.length} chimes in order!`;
        }, 420 + seq.length * 520));
      }

      function startRound() {
        const len = melodies[mIdx].length;
        const prompt = fr
          ? `Chanson ${mIdx + 1} sur ${melodies.length} : Écoute les ${len} notes, puis rejoue-les !`
          : `Song ${mIdx + 1} of ${melodies.length}: Listen to the ${len}-note melody, then play it back!`;
        api.setPrompt(prompt);
        banner.innerHTML = `<div class="round-pill">${fr ? `Chanson ${mIdx + 1} sur ${melodies.length} (${len} notes)` : `Song ${mIdx + 1} of ${melodies.length} (${len} notes)`}</div><div>${fr ? 'Écoute la mélodie puis rejoue-la sur le xylophone !' : 'Listen to the chime pattern, then tap it back!'}</div>`;
        playDemo();
      }

      replayBtn.addEventListener('click', () => { if (!playingDemo) playDemo(); });
      api.root.append(banner, padRow, replayBtn, fb);
      startRound();
    }
  });

  // Puzzle 34: Slow-Drift Bubble Pop Sorter
  register({
    num: 34,
    cat: 'motor',
    emoji: '🫧',
    title: 'Slow-Drift Bubble Pop Sorter',
    titleFr: 'Bulles Douces à Éclater',
    skill: 'Tracking & Filtering',
    skillFr: 'Attention & Tri',
    desc: 'Gently pop ONLY the floating bubbles that match the rule—no rush, pure calm fun!',
    descFr: 'Éclate doucement SEULEMENT les bulles qui suivent la règle — sans stress !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        {
          rule: fr ? 'Éclate SEULEMENT les bulles qui commencent par le son /s/ (Soleil, Souris, Serpent) !' : 'Pop ONLY bubbles that start with /s/ (Sun, Star, Sock)!',
          bubbles: fr
            ? [
                { text: '☀️ Soleil', ok: true },
                { text: '🐱 Chat', ok: false },
                { text: '🐭 Souris', ok: true },
                { text: '🎩 Chapeau', ok: false },
                { text: '🐍 Serpent', ok: true },
                { text: '🚌 Bus', ok: false }
              ]
            : [
                { text: '☀️ Sun', ok: true },
                { text: '🐱 Cat', ok: false },
                { text: '⭐ Star', ok: true },
                { text: '🎩 Hat', ok: false },
                { text: '🧦 Sock', ok: true },
                { text: '🚌 Bus', ok: false }
              ]
        },
        {
          rule: fr ? 'Éclate SEULEMENT les nombres PAIRS (2, 4, 6, 8) !' : 'Pop ONLY EVEN numbers (2, 4, 6, 8)!',
          bubbles: [
            { text: '2', ok: true },
            { text: '3', ok: false },
            { text: '4', ok: true },
            { text: '5', ok: false },
            { text: '6', ok: true },
            { text: '7', ok: false },
            { text: '8', ok: true }
          ]
        }
      ];
      let rIdx = 0;
      let anim = null;
      api.onCleanup(() => cancelAnimationFrame(anim));

      function render() {
        const r = rounds[rIdx];
        const totalOk = r.bubbles.filter((b) => b.ok).length;
        let poppedOk = 0;

        api.setPrompt(r.rule);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Bulles ${rIdx + 1} sur ${rounds.length}` : `Bubble Round ${rIdx + 1} of ${rounds.length}` }),
          api.el('div', { text: r.rule })
        ]);
        const sky = api.el('div', {
          style: 'position:relative;width:100%;max-width:680px;height:300px;border-radius:24px;background:linear-gradient(180deg,#d8f4ff,#f2fbff);border:4px solid #fff;outline:3px solid #cfeaff;overflow:hidden;'
        });
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? `0 sur ${totalOk} bulles éclatées !` : `Popped 0 of ${totalOk} matching bubbles!` });

        const objs = r.bubbles.map((b, i) => {
          const el = api.el('button', {
            type: 'button',
            style: 'position:absolute;width:104px;height:104px;border-radius:50%;border:3px solid #ffffff;background:radial-gradient(circle at 30% 25%,#ffffff,#d2f0ff 60%,#b9e4ff);box-shadow:inset 0 -6px 12px rgba(56,155,255,0.2),0 8px 16px rgba(56,155,255,0.18);font-family:Fredoka,sans-serif;font-size:1.05rem;font-weight:700;color:var(--ink);cursor:pointer;display:flex;align-items:center;justify-content:center;text-align:center;'
          }, [b.text]);
          const state = { el, ok: b.ok, popped: false, x: 24 + ((i * 92) % 520), y: 190 + (i % 3) * 45, vy: 0.35 + (i % 3) * 0.14, phase: i * 1.1 };
          el.addEventListener('click', () => {
            if (state.popped) return;
            if (state.ok) {
              state.popped = true;
              el.style.transform = 'scale(1.3)';
              el.style.opacity = '0';
              el.style.transition = 'all 0.25s ease';
              setTimeout(() => el.remove(), 260);
              poppedOk++;
              api.sfx.pop();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? `🫧 POP ! ${b.text} convient ! (${poppedOk}/${totalOk})` : `🫧 POP! ${b.text} matches! (${poppedOk}/${totalOk})`;
              if (poppedOk >= totalOk) {
                cancelAnimationFrame(anim);
                setTimeout(() => {
                  rIdx++;
                  if (rIdx >= rounds.length) api.win(fr ? 'Championne des bulles ! Quelle belle observation calme !' : 'Bubble-pop master! Gentle eyes and super rule sorting!');
                  else render();
                }, 700);
              }
            } else {
              api.sfx.boing();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? `Boing ! ${b.text} ne suit pas la règle — laisse-la s’envoler !` : `Boing! ${b.text} doesn’t match the rule—let that one float by!`;
            }
          });
          sky.appendChild(el);
          return state;
        });

        function tick() {
          const w = sky.clientWidth || 640;
          objs.forEach((o) => {
            if (o.popped) return;
            o.y -= o.vy;
            o.phase += 0.025;
            if (o.y < -108) o.y = 305;
            const drawX = Math.max(8, Math.min(w - 112, o.x + Math.sin(o.phase) * 18));
            o.el.style.left = `${drawX}px`;
            o.el.style.top = `${o.y}px`;
          });
          anim = requestAnimationFrame(tick);
        }

        api.root.append(banner, sky, fb);
        tick();
      }
      render();
    }
  });
})();
