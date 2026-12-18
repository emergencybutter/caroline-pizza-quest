// Chapter 7: Imagination, Storytelling & Creative Problem-Solving (Puzzles 39–41) — Bilingual EN / FR
(() => {
  const { register } = window.PG;

  // Puzzle 39: Sticker-Scene Story Maker
  register({
    num: 39,
    cat: 'create',
    emoji: '📖',
    title: 'Sticker-Scene Story Maker',
    titleFr: 'Atelier d’Histoires à Autocollants',
    skill: 'Storytelling',
    skillFr: 'Inventer une histoire',
    desc: 'Spin a story prompt, build your own 3-page sticker picture book, and press Play My Book!',
    descFr: 'Crée ton propre mini-livre de 3 pages avec décors, autocollants et texte, puis écoute ton livre !',
    mount(api) {
      const fr = api.isFr;
      const settings = [
        { name: fr ? 'Boulangerie sur la Lune' : 'Moon Bakery', bg: 'linear-gradient(180deg,#252052,#4a3b8c)', emoji: '🌙' },
        { name: fr ? 'Plage Ensoleillée' : 'Sunny Beach', bg: 'linear-gradient(180deg,#b8ecff,#ffe9a8)', emoji: '🏖️' },
        { name: fr ? 'Forêt Magique' : 'Magic Forest', bg: 'linear-gradient(180deg,#d8f7d8,#9be39b)', emoji: '🌲' }
      ];
      const stickers = ['🦄', '🐱', '🐸', '👧', '👶', '🍕', '🚀', '🌈', '⭐', '🏰', '🦋', '🎂'];
      const pages = [
        {
          title: fr ? 'Page 1 : Le Début' : 'Page 1: Beginning',
          setting: 0,
          items: ['🦄', '🌙'],
          caption: fr ? 'Il était une fois une licorne joyeuse partie à l’aventure !' : 'Once upon a time, a happy unicorn went on an adventure!'
        },
        {
          title: fr ? 'Page 2 : Le Problème' : 'Page 2: Problem',
          setting: 1,
          items: ['🐸', '🍕'],
          caption: fr ? 'Oh non ! Une grenouille coquine a sauté avec la pizza géante !' : 'Oh no! A silly frog bounced away with the giant pizza!'
        },
        {
          title: fr ? 'Page 3 : La Fin Heureuse' : 'Page 3: Happy Ending',
          setting: 2,
          items: ['🦄', '🐸', '🍕', '🌈'],
          caption: fr ? 'Elles ont partagé la pizza sous un arc-en-ciel et sont devenues meilleures amies !' : 'They shared the pizza under a rainbow and became best friends!'
        }
      ];
      let pIdx = 0;

      api.setPrompt(fr
        ? 'Crée un mini-livre de 3 pages ! Choisis les décors, ajoute des autocollants, écris l’histoire et appuie sur Lire mon livre !'
        : 'Create a 3-page mini storybook! Pick backdrops, add stickers, edit captions, then tap Play My Book!');

      function render() {
        const pg = pages[pIdx];
        const st = settings[pg.setting];
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: `${pg.title} (${pIdx + 1}/3)` }),
          api.el('div', { text: fr ? 'Décore tes 3 pages avec des décors et autocollants, puis appuie sur ▶️ Lire mon livre !' : 'Tap a backdrop & stickers to decorate this page, then press ▶️ Play My Book!' })
        ]);

        const tabRow = api.el('div', { class: 'choice-row' });
        pages.forEach((p, i) => {
          const btn = api.el('button', {
            type: 'button',
            class: 'icon-btn' + (i === pIdx ? ' active' : ''),
            text: `Page ${i + 1}`
          });
          btn.addEventListener('click', () => { pIdx = i; api.sfx.click(); render(); });
          tabRow.appendChild(btn);
        });

        const scene = api.el('div', {
          style: `width:100%;max-width:600px;min-height:175px;border-radius:24px;background:${st.bg};border:4px solid #fff;box-shadow:0 12px 26px rgba(79,43,128,0.16);padding:18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px;`
        });
        pg.items.forEach((em, ei) => {
          const sBtn = api.el('button', {
            type: 'button',
            title: fr ? 'Appuie pour retirer' : 'Tap to remove sticker',
            style: 'background:rgba(255,255,255,0.22);border:2px dashed rgba(255,255,255,0.6);border-radius:18px;padding:8px 12px;font-size:2.7rem;cursor:pointer;'
          }, [em]);
          sBtn.addEventListener('click', () => { pg.items.splice(ei, 1); api.sfx.click(); render(); });
          scene.appendChild(sBtn);
        });
        if (pg.items.length === 0) {
          scene.appendChild(api.el('div', { text: fr ? 'Appuie sur les autocollants ci-dessous pour les placer ici !' : 'Tap stickers below to place them here!', style: 'color:#fff;font-weight:800;text-shadow:0 2px 4px rgba(0,0,0,0.25);' }));
        }

        const bgRow = api.el('div', { class: 'choice-row' });
        settings.forEach((s, si) => {
          const btn = api.el('button', {
            type: 'button',
            class: 'icon-btn' + (pg.setting === si ? ' active' : ''),
            text: `${s.emoji} ${s.name}`
          });
          btn.addEventListener('click', () => { pg.setting = si; api.sfx.click(); render(); });
          bgRow.appendChild(btn);
        });

        const stickRow = api.el('div', { class: 'slot-row' });
        stickers.forEach((em) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:54px;min-height:54px;font-size:1.65rem;padding:6px;' }, [em]);
          btn.addEventListener('click', () => {
            if (pg.items.length < 8) { pg.items.push(em); api.sfx.pop(); render(); }
          });
          stickRow.appendChild(btn);
        });

        const capInput = api.el('input', {
          type: 'text',
          value: pg.caption,
          style: 'width:100%;max-width:600px;padding:12px 16px;border-radius:16px;border:3px solid #dfd0ff;font-family:Nunito,sans-serif;font-size:1rem;font-weight:700;color:var(--ink);'
        });
        capInput.addEventListener('input', () => { pg.caption = capInput.value; });

        const playBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '▶️ Lire et publier mon livre !' : '▶️ Play & Publish My Book!' });
        playBtn.addEventListener('click', () => {
          const fullStory = pages.map((p) => p.caption).join(' ');
          api.win(fr ? `📚 Bravo l’auteure ! Voici ton histoire : « ${fullStory} »` : `📚 You authored a 3-page book! “${fullStory}”`);
        });

        api.root.append(banner, tabRow, scene, bgRow, stickRow, capInput, playBtn);
      }
      render();
    }
  });

  // Puzzle 40: Contraption Sandbox (Mini Rube Goldberg Physics)
  register({
    num: 40,
    cat: 'create',
    emoji: '⚙️',
    title: 'Contraption Marble Sandbox',
    titleFr: 'Machine à Billes & Rampes',
    skill: 'Physics & Engineering',
    skillFr: 'Physique & Invention',
    desc: 'Place wooden ramps and bouncy mushrooms to guide the marble all the way to the golden bell!',
    descFr: 'Place des rampes en bois et des champignons rebondissants pour guider la bille jusqu’à la cloche dorée !',
    mount(api) {
      const fr = api.isFr;
      const W = 540, H = 300;
      const start = { x: 65, y: 40 };
      const bell = { x: 468, y: 235, r: 24 };
      const pieces = [
        { type: 'ramp', x: 122, y: 122, angle: 0.35, len: 135 },
        { type: 'bounce', x: 295, y: 222, r: 28 }
      ];
      let tool = 'ramp';
      let ball = null;
      let anim = null;

      api.onCleanup(() => cancelAnimationFrame(anim));
      api.setPrompt(fr
        ? 'Appuie sur le plateau pour poser des rampes ou des champignons rebondissants, puis lâche la bille pour faire sonner la cloche dorée !'
        : 'Tap anywhere on the board to place wooden ramps or bouncy mushrooms, then press Drop Marble to ring the golden bell!');
      api.root.innerHTML = '';

      const banner = api.el('div', { class: 'prompt-banner' }, [
        api.el('div', { class: 'round-pill', text: fr ? 'Atelier d’Invention' : 'Invention Sandbox' }),
        api.el('div', { text: fr ? 'Pose des rampes ou champignons rebondissants et lâche la bille pour sonner la 🔔 Cloche !' : 'Tap the board to place Ramps or Bouncy Mushrooms, then drop the marble to ring the 🔔 Golden Bell!' })
      ]);
      const canvas = api.el('canvas', { class: 'game-canvas', width: String(W), height: String(H) });
      const ctx = canvas.getContext('2d');
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Essaie de lâcher la bille maintenant — ou pose une rampe sur le plateau !' : 'Try dropping the marble now—or tap the board to add your own ramp!' });

      const toolRow = api.el('div', { class: 'choice-row' });
      const rampBtn = api.el('button', { type: 'button', class: 'icon-btn active', text: fr ? '🪵 Rampe (↘)' : '🪵 Add Ramp (↘)' });
      const rampLBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🪵 Rampe (↙)' : '🪵 Add Ramp (↙)' });
      const mushBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🍄 Champignon Rebond' : '🍄 Add Bouncy Mushroom' });
      const clearBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🗑️ Retirer le dernier' : '🗑️ Undo Last' });
      const dropBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '▶️ Lâcher la bille !' : '▶️ Drop Marble!' });

      function setTool(t, activeBtn) {
        tool = t;
        [rampBtn, rampLBtn, mushBtn].forEach((b) => b.classList.remove('active'));
        activeBtn.classList.add('active');
        api.sfx.click();
      }
      rampBtn.addEventListener('click', () => setTool('ramp', rampBtn));
      rampLBtn.addEventListener('click', () => setTool('rampL', rampLBtn));
      mushBtn.addEventListener('click', () => setTool('bounce', mushBtn));
      clearBtn.addEventListener('click', () => { pieces.pop(); api.sfx.click(); draw(); });

      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * W;
        const y = ((e.clientY - rect.top) / rect.height) * H;
        if (tool === 'bounce') pieces.push({ type: 'bounce', x, y, r: 26 });
        else pieces.push({ type: 'ramp', x, y, angle: tool === 'ramp' ? 0.34 : -0.34, len: 120 });
        api.sfx.pop();
        draw();
      });

      function draw() {
        ctx.clearRect(0, 0, W, H);
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, '#f5f0ff');
        grad.addColorStop(1, '#fff8f0');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = '#7c4dff';
        ctx.fillRect(start.x - 18, 0, 36, 30);
        ctx.beginPath();
        ctx.arc(start.x, start.y, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#ff5fa2';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(bell.x, bell.y, bell.r, 0, Math.PI * 2);
        ctx.fillStyle = '#ffd43b';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#d98a00';
        ctx.stroke();
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🔔', bell.x, bell.y + 1);

        pieces.forEach((p) => {
          if (p.type === 'ramp') {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.fillStyle = '#c98542';
            ctx.strokeStyle = '#8c5319';
            ctx.lineWidth = 3;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-p.len / 2, -7, p.len, 14, 7);
            else ctx.rect(-p.len / 2, -7, p.len, 14);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = '#ff5fa2';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
            ctx.font = '24px sans-serif';
            ctx.fillText('🍄', p.x, p.y + 1);
          }
        });

        if (ball) {
          ctx.beginPath();
          ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
          ctx.fillStyle = '#389bff';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();
        }
      }

      dropBtn.addEventListener('click', () => {
        cancelAnimationFrame(anim);
        ball = { x: start.x, y: start.y, vx: 0.8, vy: 0, r: 12 };
        fb.className = 'feedback-bar info';
        fb.textContent = fr ? 'C’est parti pour la bille... !' : 'Here goes the marble...!';
        api.sfx.click();

        let steps = 0;
        function tick() {
          steps++;
          ball.vy += 0.24;
          ball.x += ball.vx;
          ball.y += ball.vy;

          if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx) * 0.7; }
          if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx) * 0.7; }

          pieces.forEach((p) => {
            if (p.type === 'bounce') {
              const dx = ball.x - p.x, dy = ball.y - p.y;
              const dist = Math.hypot(dx, dy);
              if (dist < p.r + ball.r && dist > 0) {
                const nx = dx / dist, ny = dy / dist;
                ball.x = p.x + nx * (p.r + ball.r + 1);
                ball.y = p.y + ny * (p.r + ball.r + 1);
                ball.vx = nx * 6.5 + 1.8;
                ball.vy = ny * 7.2 - 2.2;
                api.sfx.boing();
              }
            } else {
              const dx = ball.x - p.x, dy = ball.y - p.y;
              const cos = Math.cos(-p.angle), sin = Math.sin(-p.angle);
              const lx = dx * cos - dy * sin;
              const ly = dx * sin + dy * cos;
              if (Math.abs(lx) <= p.len / 2 + 4 && ly >= -ball.r - 8 && ly <= 10) {
                const unx = Math.sin(p.angle), uny = -Math.cos(p.angle);
                const dot = ball.vx * unx + ball.vy * uny;
                if (dot < 0) {
                  ball.vx -= 1.45 * dot * unx;
                  ball.vy -= 1.45 * dot * uny;
                  ball.vx += Math.sin(p.angle) * 0.45;
                  ball.x += unx * 3;
                  ball.y += uny * 3;
                }
              }
            }
          });

          draw();

          if (Math.hypot(ball.x - bell.x, ball.y - bell.y) < bell.r + ball.r) {
            api.sfx.fanfare();
            fb.className = 'feedback-bar success';
            fb.textContent = fr ? '🔔 DRING-DRING ! Ta machine a fait sonner la cloche dorée !' : '🔔 DING-A-LING! Your contraption rang the Golden Bell!';
            setTimeout(() => api.win(fr ? 'Bravo l’ingénieure ! Ta machine à billes a fait sonner la cloche !' : 'Junior Engineer! Your marble contraption rang the golden bell!'), 650);
            return;
          }

          if (ball.y > H + 30 || steps > 420) {
            ball = null;
            draw();
            api.sfx.wrong();
            fb.className = 'feedback-bar try';
            fb.textContent = fr ? 'Presque ! Pose une rampe ou un champignon rebondissant là où la bille est tombée !' : 'Almost! Tap the board to add another ramp or bouncy mushroom right where the marble fell!';
            return;
          }
          anim = requestAnimationFrame(tick);
        }
        tick();
      });

      toolRow.append(rampBtn, rampLBtn, mushBtn, clearBtn);
      api.root.append(banner, canvas, toolRow, dropBtn, fb);
      draw();
    }
  });

  // Puzzle 41: Mix-and-Match Creature Lab
  register({
    num: 41,
    cat: 'create',
    emoji: '🧬',
    title: 'Mix-and-Match Creature Lab',
    titleFr: 'Le Labo des Créatures Rigolotes',
    skill: 'Creative Engineering',
    skillFr: 'Créativité & Logique',
    desc: 'Invent wacky hybrid creatures whose special body parts solve funny habitat missions!',
    descFr: 'Invente des créatures rigolotes dont les super-pouvoirs réussissent des missions dans la nature !',
    mount(api) {
      const fr = api.isFr;
      const missions = [
        {
          prompt: fr
            ? 'Mission 1 : Invente une créature qui peut NAGER sous l’eau ET attraper des pommes tout en haut d’un grand arbre !'
            : 'Mission 1: Invent a creature that can SWIM underwater AND reach high apples in a tall tree!',
          need: ['reach', 'swim'],
          celebrate: fr
            ? 'Ta créature nageuse au long cou a plongé dans le lac ET croqué les plus hautes pommes !'
            : 'Your tall-necked swimming creature dove in the lake AND munched the highest apples!'
        },
        {
          prompt: fr
            ? 'Mission 2 : Invente une créature qui reste bien au CHAUD dans la neige ET qui peut VOLER au-dessus des montagnes !'
            : 'Mission 2: Invent a creature that stays warm in the SNOW AND can FLY over icy mountains!',
          need: ['warm', 'fly'],
          celebrate: fr
            ? 'Ta créature toute douce et ailée a volé joyeusement au-dessus des sommets enneigés !'
            : 'Your cozy-furred flying creature soared happily over the snowy mountain peaks!'
        }
      ];
      const heads = [
        { id: 'giraffe', emoji: '🦒', label: fr ? 'Long cou de Girafe (Attrape haut !)' : 'Tall Giraffe Neck (Reaches High!)', trait: 'reach' },
        { id: 'cat', emoji: '🐱', label: fr ? 'Tête de Chat (Super oreilles !)' : 'Cute Cat Head (Great Ears!)', trait: 'hear' },
        { id: 'owl', emoji: '🦉', label: fr ? 'Tête de Hibou (Voit la nuit !)' : 'Wise Owl Head (Night Eyes!)', trait: 'see' }
      ];
      const bodies = [
        { id: 'bear', emoji: '🐻‍❄️', label: fr ? 'Fourrure d’Ours Polaire (Reste au chaud !)' : 'Fluffy Polar-Bear Fur (Stays Warm!)', trait: 'warm' },
        { id: 'turtle', emoji: '🐢', label: fr ? 'Carapace de Tortue (Maison solide !)' : 'Sturdy Turtle Shell (Cozy Home!)', trait: 'shell' },
        { id: 'uni', emoji: '🦄', label: fr ? 'Corps de Licorne (Court vite !)' : 'Sparkly Unicorn Body (Fast Runner!)', trait: 'run' }
      ];
      const movers = [
        { id: 'fish', emoji: '🐟', label: fr ? 'Nageoire de Poisson (Nage sous l’eau !)' : 'Fish Tail Fin (Swims Underwater!)', trait: 'swim' },
        { id: 'wing', emoji: '🦋', label: fr ? 'Ailes de Papillon (Vole très haut !)' : 'Butterfly Wings (Flies High!)', trait: 'fly' },
        { id: 'hop', emoji: '🦘', label: fr ? 'Pattes de Kangourou (Grands bonds !)' : 'Bouncy Kangaroo Legs (Big Hops!)', trait: 'hop' }
      ];

      let mIdx = 0;
      let sel = { h: 1, b: 1, m: 2 };

      function render() {
        const m = missions[mIdx];
        api.setPrompt(m.prompt);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Mission Créature ${mIdx + 1} sur ${missions.length}` : `Creature Mission ${mIdx + 1} of ${missions.length}` }),
          api.el('div', { text: m.prompt })
        ]);

        const h = heads[sel.h], b = bodies[sel.b], mv = movers[sel.m];
        const stage = api.el('div', { class: 'visual-box' }, [
          api.el('div', { text: `${h.emoji} + ${b.emoji} + ${mv.emoji}`, style: 'font-size:3.5rem;letter-spacing:8px;' }),
          api.el('div', { text: `${h.label} • ${b.label} • ${mv.label}`, style: 'font-weight:800;color:var(--ink-soft);text-align:center;' })
        ]);

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur les boutons pour mélanger Tête, Corps et Ailes/Nageoires !' : 'Tap the buttons to mix and match Head, Body, and Tail/Wings!' });

        const row = api.el('div', { class: 'choice-row' });
        const hBtn = api.el('button', { type: 'button', class: 'choice-btn', text: fr ? `🔄 Tête : ${h.emoji}` : `🔄 Head: ${h.emoji}` });
        const bBtn = api.el('button', { type: 'button', class: 'choice-btn', text: fr ? `🔄 Corps : ${b.emoji}` : `🔄 Body: ${b.emoji}` });
        const mBtn = api.el('button', { type: 'button', class: 'choice-btn', text: fr ? `🔄 Queue/Ailes : ${mv.emoji}` : `🔄 Tail/Wings: ${mv.emoji}` });

        hBtn.addEventListener('click', () => { sel.h = (sel.h + 1) % heads.length; api.sfx.click(); render(); });
        bBtn.addEventListener('click', () => { sel.b = (sel.b + 1) % bodies.length; api.sfx.click(); render(); });
        mBtn.addEventListener('click', () => { sel.m = (sel.m + 1) % movers.length; api.sfx.click(); render(); });

        const testBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '🧪 Tester dans la nature !' : '🧪 Test in Habitat!' });
        testBtn.addEventListener('click', () => {
          const traits = [h.trait, b.trait, mv.trait];
          const ok = m.need.every((t) => traits.includes(t));
          if (ok) {
            api.sfx.step();
            fb.className = 'feedback-bar success';
            fb.textContent = `🎉 ${m.celebrate}`;
            api.speak(m.celebrate);
            setTimeout(() => {
              mIdx++;
              if (mIdx >= missions.length) api.win(fr ? 'Géniale inventrice de créatures ! Tes deux créatures ont réussi leurs missions !' : 'Brilliant Creature Inventor! Both amazing creatures thrived in their habitats!');
              else render();
            }, 1500);
          } else {
            api.sfx.wrong();
            fb.className = 'feedback-bar try';
            fb.textContent = fr ? 'Vérifie les DEUX parties de la mission — change Tête, Corps ou Ailes/Nageoires !' : 'Check BOTH parts of the mission—cycle Head, Body, or Tail/Wings until it has both superpowers!';
          }
        });

        row.append(hBtn, bBtn, mBtn);
        api.root.append(banner, stage, row, testBtn, fb);
      }
      render();
    }
  });
})();
