// Chapter 4: Visual Perception, Spatial Reasoning & Pre-Coding (Puzzles 23–30) — Bilingual EN / FR
(() => {
  const { register } = window.PG;

  // Puzzle 23: Spot the 5 Differences (4 Watercolor Worlds: Park, Space, Dinosaurs, Mermaids)
  register({
    num: 23,
    cat: 'spatial',
    emoji: '👀',
    title: 'Spot the 5 Differences',
    titleFr: 'Le Jeu des 5 Différences',
    skill: 'Visual Scanning',
    skillFr: 'Observation fine',
    desc: 'Compare two watercolor pictures across 4 magical worlds (Park, Space, Dinosaurs & Mermaids) and tap all 5 hidden differences!',
    descFr: 'Compare deux illustrations aquarelle dans 4 mondes magiques (Parc, Espace, Dinosaures & Sirènes) et trouve les 5 différences !',
    mount(api) {
      const fr = api.isFr;
      const SCENES = [
        {
          id: 'park',
          emoji: '🧺',
          name: fr ? 'Parc' : 'Sunny Park',
          imgA: './images/spot-park-a.jpg',
          imgB: './images/spot-park-b.jpg',
          missHint: fr ? 'Regarde bien le ciel, le voilier, les fleurs et le ballon !' : 'Look closely—try scanning the sky, sailboat, flowers, and ball!',
          diffs: [
            { id: 'sun', x: 16.5, y: 17.5, r: 10.5, label: fr ? 'Soleil ou Nuage' : 'Smiling Sun vs. Fluffy Cloud' },
            { id: 'butterfly', x: 52.8, y: 19.8, r: 7.5, label: fr ? 'Papillon bleu dans le ciel' : 'Blue Butterfly in Sky' },
            { id: 'sail', x: 79.5, y: 47.5, r: 9.5, label: fr ? 'Voile rose ou turquoise' : 'Pink Sail vs. Teal Sail' },
            { id: 'flower', x: 21.8, y: 85.2, r: 7.5, label: fr ? 'Tournesol jaune en plus' : 'Extra Yellow Sunflower' },
            { id: 'balloon', x: 85.6, y: 85.2, r: 8.5, label: fr ? 'Ballon rouge ou violet étoilé' : 'Red Ball vs. Purple Star Ball' }
          ]
        },
        {
          id: 'space',
          emoji: '🚀',
          name: fr ? 'Espace' : 'Outer Space',
          imgA: './images/spot-space-a.jpg',
          imgB: './images/spot-space-b.jpg',
          missHint: fr ? 'Regarde bien près de la lune, la fusée, la planète, l’alien et le rocher !' : 'Look closely at the moon, rocket, planet ring, alien, and space rock!',
          diffs: [
            { id: 'shooting', x: 38.5, y: 17.5, r: 9.5, label: fr ? 'Étoile filante dorée' : 'Golden Shooting Star' },
            { id: 'rocket', x: 34.5, y: 42.5, r: 12.5, label: fr ? 'Fusée rouge ou jaune' : 'Red vs. Yellow Rocket' },
            { id: 'ring', x: 75.5, y: 30.0, r: 16.0, label: fr ? 'Anneau rose ou bleu' : 'Pink vs. Blue Planet Ring' },
            { id: 'crown', x: 23.5, y: 71.0, r: 8.5, label: fr ? 'Couronne dorée de l’alien' : 'Alien’s Golden Crown' },
            { id: 'crystal', x: 81.5, y: 77.0, r: 12.0, label: fr ? 'Astéroïde orange ou cristal violet' : 'Orange Asteroid vs. Purple Crystal' }
          ]
        },
        {
          id: 'dino',
          emoji: '🦕',
          name: fr ? 'Dinosaures' : 'Dinosaurs',
          imgA: './images/spot-dino-a.jpg',
          imgB: './images/spot-dino-b.jpg',
          missHint: fr ? 'Regarde bien le ciel, le volcan, le tricératops, le nid et le champignon !' : 'Look closely at the sky, volcano cloud, triceratops, egg nest, and mushroom!',
          diffs: [
            { id: 'ptero', x: 24.5, y: 17.5, r: 10.5, label: fr ? 'Ptérodactyle violet' : 'Purple Pterodactyl' },
            { id: 'volcano', x: 81.8, y: 16.5, r: 10.5, label: fr ? 'Nuage blanc ou cœur rose' : 'White Cloud vs. Pink Heart Cloud' },
            { id: 'hibiscus', x: 82.3, y: 49.0, r: 7.0, label: fr ? 'Fleur rouge sur le tricératops' : 'Red Flower on Triceratops' },
            { id: 'baby', x: 22.5, y: 72.5, r: 9.0, label: fr ? 'Bébé dino qui sort de l’œuf' : 'Hatching Baby Dino' },
            { id: 'mushroom', x: 87.8, y: 83.0, r: 9.5, label: fr ? 'Champignon rouge à pois' : 'Red Polka-Dot Mushroom' }
          ]
        },
        {
          id: 'mermaid',
          emoji: '🧜‍♀️',
          name: fr ? 'Sirènes' : 'Mermaids',
          imgA: './images/spot-mermaid-a.jpg',
          imgB: './images/spot-mermaid-b.jpg',
          missHint: fr ? 'Regarde bien la pieuvre, la sirène, l’eau à droite, le coffre et le sable !' : 'Look closely at the octopus, mermaid tail, right water, treasure chest, and sand!',
          diffs: [
            { id: 'hat', x: 20.8, y: 18.0, r: 8.5, label: fr ? 'Chapeau jaune de la pieuvre' : 'Octopus’s Yellow Sun Hat' },
            { id: 'seahorse', x: 81.8, y: 35.5, r: 9.0, label: fr ? 'Hippocampe orange' : 'Orange Seahorse' },
            { id: 'tail', x: 59.5, y: 62.5, r: 14.5, label: fr ? 'Queue turquoise ou violette' : 'Teal vs. Purple Mermaid Tail' },
            { id: 'chest', x: 24.0, y: 76.0, r: 12.0, label: fr ? 'Pièces d’or ou perles roses' : 'Gold Coins vs. Pink Pearls' },
            { id: 'starfish', x: 79.0, y: 87.5, r: 9.5, label: fr ? 'Étoile de mer rose' : 'Pink Starfish on Sand' }
          ]
        }
      ];

      let sceneIdx = 0;
      const foundByScene = SCENES.map(() => new Set());
      let hintId = null;
      let starAwarded = false;

      api.setPrompt(fr
        ? 'Choisis un monde magique et appuie sur les 5 différences entre l’Image A et l’Image B !'
        : 'Pick a magical world and tap all 5 differences on Picture A or Picture B!');
      api.root.innerHTML = '';

      const tabsRow = api.el('div', { class: 'choice-row', style: 'margin-bottom:4px;' });
      const banner = api.el('div', { class: 'prompt-banner' });
      const wrap = api.el('div', { class: 'side-by-side' });
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur chaque différence trouvée sur A ou B !' : 'Tap any difference you spot on Picture A or Picture B!' });

      function buildSceneCard(scene, found, label, imgSrc, altText) {
        const card = api.el('div', { class: 'visual-box', style: 'padding:10px;width:100%;' }, [
          api.el('div', { text: label, style: 'font-family:Fredoka,sans-serif;font-weight:700;color:var(--purple-dark);' })
        ]);
        const frame = api.el('div', {
          style: 'position:relative;width:100%;aspect-ratio:4/3;border-radius:18px;overflow:hidden;border:4px solid #fff;box-shadow:0 10px 24px rgba(79,43,128,0.14);cursor:crosshair;user-select:none;touch-action:manipulation;background:#eaf6ff;'
        });
        const img = api.el('img', {
          src: imgSrc,
          alt: altText,
          style: 'width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;'
        });
        frame.appendChild(img);

        scene.diffs.forEach((d) => {
          if (found.has(d.id)) {
            const ring = api.el('div', {
              style: `position:absolute;left:${d.x}%;top:${d.y}%;width:${d.r * 2}%;height:${d.r * 2 * (4 / 3)}%;transform:translate(-50%,-50%);border-radius:50%;border:4px solid #1fd196;background:rgba(31,209,150,0.18);box-shadow:0 0 0 3px #fff,0 0 14px rgba(31,209,150,0.65);pointer-events:none;`
            });
            frame.appendChild(ring);
          } else if (hintId === d.id) {
            const ring = api.el('div', {
              style: `position:absolute;left:${d.x}%;top:${d.y}%;width:${d.r * 2.2}%;height:${d.r * 2.2 * (4 / 3)}%;transform:translate(-50%,-50%);border-radius:50%;border:4px dashed #ffb800;background:rgba(255,184,0,0.22);box-shadow:0 0 0 3px #fff;pointer-events:none;`
            });
            frame.appendChild(ring);
          }
        });

        frame.addEventListener('click', (e) => handleTap(e, frame));
        card.appendChild(frame);
        return card;
      }

      function handleTap(e, frameEl) {
        const scene = SCENES[sceneIdx];
        const found = foundByScene[sceneIdx];
        const rect = frameEl.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        const hit = scene.diffs.find((d) => {
          if (found.has(d.id)) return false;
          const dx = px - d.x;
          const dy = (py - d.y) * (3 / 4);
          return Math.hypot(dx, dy) <= d.r + 3;
        });
        if (hit) {
          found.add(hit.id);
          hintId = null;
          api.sfx.step();
          fb.className = 'feedback-bar success';
          fb.textContent = fr ? `🎉 Trouvé #${found.size} : ${hit.label} !` : `🎉 Found #${found.size}: ${hit.label}!`;
          render();
          if (found.size === scene.diffs.length) {
            const allDone = foundByScene.every((s, idx) => s.size === SCENES[idx].diffs.length);
            if (!starAwarded) {
              starAwarded = true;
              setTimeout(() => api.win(fr
                ? `Œil d’aigle ! Tu as trouvé les 5 différences (${scene.name}) ! Essaie aussi les autres mondes !`
                : `Eagle eyes! You found all 5 differences in ${scene.name}! Try the other worlds too!`), 650);
            } else {
              api.sfx.win();
              fb.className = 'feedback-bar success';
              fb.textContent = allDone
                ? (fr ? '🏆 INCROYABLE ! Tu as terminé les 4 mondes des 5 différences !' : '🏆 AMAZING! You completed all 4 Spot-the-Difference worlds!')
                : (fr ? `🎉 Bravo ! Toutes les différences trouvées dans ${scene.name} ! Choisis un autre monde ci-dessus !` : `🎉 Awesome! All 5 found in ${scene.name}! Pick another world above!`);
            }
          }
        } else {
          api.sfx.wrong();
          fb.className = 'feedback-bar try';
          fb.textContent = scene.missHint;
        }
      }

      function render() {
        const scene = SCENES[sceneIdx];
        const found = foundByScene[sceneIdx];

        tabsRow.innerHTML = '';
        SCENES.forEach((sc, idx) => {
          const done = foundByScene[idx].size === sc.diffs.length;
          const active = idx === sceneIdx;
          const btn = api.el('button', {
            type: 'button',
            class: 'choice-btn' + (active ? ' selected' : '') + (done ? ' correct' : ''),
            style: 'min-height:46px;padding:8px 16px;font-size:1rem;flex-direction:row;gap:6px;',
            text: `${sc.emoji} ${sc.name}${done ? ' ✅' : ''}`
          });
          btn.addEventListener('click', () => {
            if (sceneIdx === idx) return;
            api.sfx.tap();
            sceneIdx = idx;
            hintId = null;
            fb.className = 'feedback-bar info';
            fb.textContent = fr ? 'Appuie sur chaque différence trouvée sur A ou B !' : 'Tap any difference you spot on Picture A or Picture B!';
            render();
          });
          tabsRow.appendChild(btn);
        });

        banner.innerHTML = `<div class="round-pill">${scene.emoji} ${scene.name} — ${fr ? `${found.size} / ${scene.diffs.length} trouvées` : `Found ${found.size} of ${scene.diffs.length}`}</div><div>${fr ? 'Appuie sur chaque différence entre l’Image A et l’Image B !' : 'Tap every difference between Picture A and Picture B!'}</div>`;
        wrap.innerHTML = '';
        wrap.appendChild(buildSceneCard(
          scene,
          found,
          fr ? 'Image A' : 'Picture A',
          scene.imgA,
          `${scene.name} — Picture A`
        ));
        wrap.appendChild(buildSceneCard(
          scene,
          found,
          fr ? 'Image B' : 'Picture B',
          scene.imgB,
          `${scene.name} — Picture B`
        ));
      }

      api.setHint(() => {
        const scene = SCENES[sceneIdx];
        const found = foundByScene[sceneIdx];
        const next = scene.diffs.find((d) => !found.has(d.id));
        if (next) {
          hintId = next.id;
          fb.className = 'feedback-bar info';
          fb.textContent = fr ? '💡 Indice : Regarde dans le cercle doré !' : '💡 Hint: Check the glowing golden circle!';
          render();
        }
      });

      api.root.append(tabsRow, banner, wrap, fb);
      render();
    }
  });

  // Puzzle 24: Tangram Shape Builder
  register({
    num: 24,
    cat: 'spatial',
    emoji: '🔺',
    title: 'Tangram Shape Builder',
    titleFr: 'Tangram Fusée Géométrique',
    skill: 'Geometric Composition',
    skillFr: 'Géométrie & Formes',
    desc: 'Rotate and snap geometric shapes into place to build a colorful Rocket!',
    descFr: 'Fais tourner et emboîte les formes géométriques pour construire la fusée !',
    mount(api) {
      const fr = api.isFr;
      const pieces = [
        { id: 'nose', name: fr ? 'Pointe Rose' : 'Pink Roof Triangle', targetRot: 0, color: '#ff5fa2', pts: '150,24 102,94 198,94', x: 150, y: 66 },
        { id: 'body', name: fr ? 'Carré Violet' : 'Purple Square Body', targetRot: 0, color: '#7c4dff', pts: '102,94 198,94 198,190 102,190', x: 150, y: 142 },
        { id: 'finL', name: fr ? 'Aile Gauche' : 'Left Teal Fin', targetRot: 0, color: '#18b8a8', pts: '102,135 52,190 102,190', x: 84, y: 170 },
        { id: 'finR', name: fr ? 'Aile Droite' : 'Right Gold Fin', targetRot: 0, color: '#ffb800', pts: '198,135 248,190 198,190', x: 216, y: 170 }
      ];
      const placed = new Set();
      let selected = 'nose';
      let rot = 90;

      api.setPrompt(fr
        ? 'Construis la fusée ! Choisis une forme, tourne-la jusqu’à 0° pour l’aligner, puis clique sur Emboîter !'
        : 'Build the Rocket! Pick a shape piece, tap Rotate until it points straight up (0°), then tap Snap into Rocket!');
      api.root.innerHTML = '';

      const banner = api.el('div', { class: 'prompt-banner' }, [
        api.el('div', { class: 'round-pill', text: fr ? 'Plan de la Fusée Tangram' : 'Tangram Rocket Blueprint' }),
        api.el('div', { text: fr ? '1) Choisis une forme  2) Tourne jusqu’au bon sens  3) Emboîte-la !' : '1) Pick a shape  2) Rotate until it matches the outline  3) Snap it in!' })
      ]);
      const visual = api.el('div', { class: 'visual-box', style: 'flex-direction:row;flex-wrap:wrap;gap:24px;' });
      const boardBox = api.el('div');
      const pieceBox = api.el('div', { style: 'display:flex;flex-direction:column;align-items:center;gap:10px;' });
      const trayRow = api.el('div', { class: 'choice-row' });
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Tourne la forme jusqu’à ce qu’elle corresponde au contour en pointillés !' : 'Rotate the selected shape until it matches the dashed outline!' });

      function draw() {
        const outlines = pieces.map((p) => {
          const isPlaced = placed.has(p.id);
          const isSel = selected === p.id && !isPlaced;
          return `<polygon points="${p.pts}" fill="${isPlaced ? p.color : isSel ? p.color + '28' : '#f3eeff'}" stroke="${isPlaced ? '#fff' : isSel ? p.color : '#bda8f5'}" stroke-width="3.5" stroke-dasharray="${isPlaced ? '0' : '7 5'}"/>`;
        }).join('');
        boardBox.innerHTML = `<svg viewBox="0 0 300 220" width="270" height="200">${outlines}</svg>`;

        const cur = pieces.find((p) => p.id === selected);
        pieceBox.innerHTML = '';
        if (cur && !placed.has(cur.id)) {
          pieceBox.innerHTML = `
            <div style="font-family:Fredoka,sans-serif;font-weight:700;color:var(--purple-dark);">${cur.name} (${rot}°)</div>
            <svg viewBox="0 0 300 220" width="150" height="115" style="background:#fff;border-radius:16px;border:3px solid #eadcff;">
              <g transform="rotate(${rot} ${cur.x} ${cur.y})">
                <polygon points="${cur.pts}" fill="${cur.color}" stroke="#fff" stroke-width="3"/>
              </g>
            </svg>
          `;
          const rotBtn = api.el('button', { type: 'button', class: 'choice-btn', text: fr ? '↻ Tourner 90°' : '↻ Rotate 90°', style: 'min-height:54px;' });
          const snapBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '🧲 Emboîter !' : '🧲 Snap Into Rocket!' });
          rotBtn.addEventListener('click', () => { rot = (rot + 90) % 360; api.sfx.click(); draw(); });
          snapBtn.addEventListener('click', () => {
            const ok = rot === cur.targetRot || (cur.id === 'body' && rot % 90 === 0);
            if (ok) {
              placed.add(cur.id);
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? `✨ Clic ! ${cur.name} est bien en place !` : `✨ Clack! ${cur.name} snapped right in!`;
              const next = pieces.find((p) => !placed.has(p.id));
              if (!next) {
                draw();
                setTimeout(() => api.win(fr ? '3-2-1 Décollage ! Tu as assemblé toute la Fusée Tangram !' : '3-2-1 Blast Off! You built the whole Tangram Rocket!'), 650);
                return;
              }
              selected = next.id;
              rot = 90;
              draw();
            } else {
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? 'Tourne encore un peu avec ↻ Tourner jusqu’à bien l’aligner !' : 'Turn it a little more with ↻ Rotate until its shape lines up with the dashed spot!';
            }
          });
          pieceBox.append(api.el('div', { class: 'choice-row' }, [rotBtn, snapBtn]));
        }

        trayRow.innerHTML = '';
        pieces.forEach((p) => {
          const isPlaced = placed.has(p.id);
          const btn = api.el('button', {
            type: 'button',
            class: 'choice-btn' + (isPlaced ? ' correct' : selected === p.id ? ' selected' : ''),
            style: 'min-height:52px;font-size:0.95rem;'
          }, [isPlaced ? `✅ ${p.name}` : p.name]);
          btn.disabled = isPlaced;
          btn.addEventListener('click', () => { selected = p.id; rot = p.id === 'body' ? 0 : 180; api.sfx.click(); draw(); });
          trayRow.appendChild(btn);
        });
      }

      visual.append(boardBox, pieceBox);
      api.root.append(banner, visual, trayRow, fb);
      draw();
    }
  });

  // Puzzle 25: Mirror-Butterfly Symmetry Painter
  register({
    num: 25,
    cat: 'spatial',
    emoji: '🦋',
    title: 'Mirror-Butterfly Symmetry',
    titleFr: 'Papillon Miroir (Symétrie)',
    skill: 'Bilateral Symmetry',
    skillFr: 'Symétrie miroir',
    desc: 'Paint the right butterfly wing so it is an exact mirror twin of the left wing!',
    descFr: 'Peins l’aile droite du papillon pour qu’elle soit le reflet exact en miroir de l’aile gauche !',
    mount(api) {
      const fr = api.isFr;
      const pattern = [
        ['', '#ff5fa2', '#ff5fa2', ''],
        ['#ffb800', '#7c4dff', '#ff5fa2', '#18b8a8'],
        ['#ffb800', '#18b8a8', '#7c4dff', ''],
        ['', '#ff5fa2', '', '']
      ];
      const right = Array.from({ length: 4 }, () => Array(4).fill(''));
      let brush = '#ff5fa2';
      const palette = [
        { c: '#ff5fa2', name: fr ? 'Rose' : 'Pink' },
        { c: '#7c4dff', name: fr ? 'Violet' : 'Purple' },
        { c: '#ffb800', name: fr ? 'Or' : 'Gold' },
        { c: '#18b8a8', name: fr ? 'Turquoise' : 'Teal' },
        { c: '', name: fr ? 'Gomme' : 'Eraser' }
      ];

      api.setPrompt(fr
        ? 'Peins l’aile droite en miroir de l’aile gauche ! Attention : les cases près du corps se reflètent près du corps !'
        : 'Paint the right butterfly wing to mirror the left wing! Watch closely—squares near the middle body mirror near the middle body!');
      api.root.innerHTML = '';

      const banner = api.el('div', { class: 'prompt-banner' }, [
        api.el('div', { class: 'round-pill', text: fr ? 'Défi de Symétrie' : 'Symmetry Challenge' }),
        api.el('div', { text: fr ? 'Choisis une couleur puis remplis l’aile DROITE en miroir de l’aile GAUCHE !' : 'Pick a color below, then tap the RIGHT wing squares to mirror the LEFT wing!' })
      ]);
      const palRow = api.el('div', { class: 'choice-row' });
      const stage = api.el('div', { class: 'visual-box', style: 'flex-direction:row;flex-wrap:wrap;gap:14px;' });
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Astuce : un miroir inverse la gauche et la droite !' : 'Remember: a mirror flips Left ↔ Right!' });

      function drawPalette() {
        palRow.innerHTML = '';
        palette.forEach((p) => {
          const btn = api.el('button', {
            type: 'button',
            class: 'choice-btn' + (brush === p.c ? ' selected' : ''),
            style: `min-width:84px;min-height:52px;font-size:0.95rem;${p.c ? `background:${p.c};color:#fff;border-color:${brush === p.c ? '#34254d' : '#fff'};` : ''}`
          }, [p.c ? p.name : (fr ? '🧽 Gomme' : '🧽 Erase')]);
          btn.addEventListener('click', () => { brush = p.c; api.sfx.click(); drawPalette(); });
          palRow.appendChild(btn);
        });
      }

      function drawWings() {
        stage.innerHTML = '';
        const leftGrid = api.el('div', { class: 'mini-grid', style: 'grid-template-columns:repeat(4,46px);' });
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const col = pattern[r][c];
            leftGrid.appendChild(api.el('div', {
              class: 'grid-cell',
              style: `width:46px;height:46px;cursor:default;background:${col || '#f8f5ff'};`
            }, [col ? '✨' : '']));
          }
        }
        const body = api.el('div', {
          style: 'width:26px;height:200px;border-radius:999px;background:linear-gradient(180deg,#5b2ee0,#ff5fa2);display:flex;align-items:center;justify-content:center;color:#fff;font-size:1.1rem;'
        }, ['🦋']);

        const rightGrid = api.el('div', { class: 'mini-grid', style: 'grid-template-columns:repeat(4,46px);' });
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const col = right[r][c];
            const cell = api.el('button', {
              type: 'button',
              class: 'grid-cell',
              style: `width:46px;height:46px;background:${col || '#ffffff'};`
            }, [col ? '✨' : '']);
            cell.addEventListener('click', () => { right[r][c] = brush; api.sfx.pop(); drawWings(); });
            rightGrid.appendChild(cell);
          }
        }
        stage.append(leftGrid, body, rightGrid);
      }

      const checkBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '🦋 Vérifier ma symétrie !' : '🦋 Check My Symmetry!' });
      checkBtn.addEventListener('click', () => {
        let wrongCount = 0;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            if (right[r][c] !== pattern[r][3 - c]) wrongCount++;
          }
        }
        if (wrongCount === 0) {
          api.win(fr ? 'Magnifique ! Les ailes de ton papillon sont parfaitement symétriques !' : 'Flutter-tastic! Your butterfly wings are 100% symmetrical!');
        } else {
          api.sfx.wrong();
          fb.className = 'feedback-bar try';
          fb.textContent = fr
            ? `Presque ! ${wrongCount} case${wrongCount > 1 ? 's' : ''} ne sont pas encore en miroir. Vérifie ligne par ligne depuis le milieu !`
            : `Almost! ${wrongCount} square${wrongCount > 1 ? 's' : ''} don’t quite mirror the left wing yet. Check row by row from the middle body!`;
        }
      });

      api.root.append(banner, palRow, stage, checkBtn, fb);
      drawPalette();
      drawWings();
    }
  });

  // Puzzle 26: Program-the-Puppy Grid Maze (Pre-Coding)
  register({
    num: 26,
    cat: 'spatial',
    emoji: '🤖',
    title: 'Program-the-Puppy Maze',
    titleFr: 'Programme le Chiot (Labyrinthe)',
    skill: 'Pre-Coding & Logic',
    skillFr: 'Pré-codage',
    desc: 'Build a step-by-step arrow program to guide Puppy around puddles to the bone!',
    descFr: 'Crée un programme de flèches étape par étape pour guider le chiot jusqu’à l’os sans marcher dans les flaques !',
    mount(api) {
      const fr = api.isFr;
      const levels = [
        {
          size: 4, start: [3, 0], goal: [1, 2], puddles: [[2, 0], [2, 1]],
          hint: fr ? 'Essaie : Droite, Droite, Haut, Haut !' : 'Try: Right, Right, Up, Up!'
        },
        {
          size: 4, start: [3, 0], goal: [0, 3], puddles: [[2, 0], [2, 1], [1, 1], [2, 3]],
          hint: fr ? 'Essaie : Droite, Droite, Haut, Haut, Haut, Droite !' : 'Go Right, Right, Up, Up, Up, Right!'
        }
      ];
      let lIdx = 0;
      let runTimer = null;
      api.onCleanup(() => clearInterval(runTimer));

      function render() {
        const lv = levels[lIdx];
        let queue = [];
        let pup = [...lv.start];
        let running = false;

        api.setPrompt(fr
          ? `Niveau ${lIdx + 1} : Appuie sur les flèches pour guider le chiot jusqu’à l’os en évitant les flaques, puis appuie sur GO !`
          : `Level ${lIdx + 1}: Tap arrow cards to build a path from Puppy to the Bone, avoiding puddles, then press GO!`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Labyrinthe Code ${lIdx + 1} sur ${levels.length}` : `Coding Maze ${lIdx + 1} of ${levels.length}` }),
          api.el('div', { text: fr ? 'Appuie sur les flèches pour programmer le trajet du chiot, puis appuie sur ▶️ GO !' : 'Tap arrow blocks to program Puppy’s steps, then press ▶️ GO!' })
        ]);
        const gridEl = api.el('div', { class: 'mini-grid', style: `grid-template-columns:repeat(${lv.size},60px);` });
        const queueEl = api.el('div', { class: 'slot-row', style: 'min-height:54px;background:#f7f2ff;padding:10px 14px;border-radius:16px;width:100%;max-width:640px;' });
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur ⬆️ ⬇️ ⬅️ ➡️ pour ajouter des étapes !' : 'Tap ⬆️ ⬇️ ⬅️ ➡️ to add steps to your program!' });

        function drawGrid() {
          gridEl.innerHTML = '';
          for (let r = 0; r < lv.size; r++) {
            for (let c = 0; c < lv.size; c++) {
              const isPup = pup[0] === r && pup[1] === c;
              const isGoal = lv.goal[0] === r && lv.goal[1] === c;
              const isPuddle = lv.puddles.some(([pr, pc]) => pr === r && pc === c);
              gridEl.appendChild(api.el('div', {
                class: 'grid-cell',
                style: `width:60px;height:60px;cursor:default;${isPup ? 'background:#fff4cc;border-color:#ffb800;' : isGoal ? 'background:#dcffef;border-color:#1fd196;' : isPuddle ? 'background:#d7efff;border-color:#78c2ff;' : ''}`
              }, [isPup ? '🐶' : isGoal ? '🦴' : isPuddle ? '💧' : '🌿']));
            }
          }
        }

        function drawQueue(activeIdx = -1) {
          queueEl.innerHTML = '';
          if (queue.length === 0) {
            queueEl.textContent = fr ? 'Ton programme apparaîtra ici...' : 'Your program appears here...';
            return;
          }
          queue.forEach((cmd, i) => {
            queueEl.appendChild(api.el('span', {
              class: 'tile-num',
              style: `font-size:1.25rem;padding:6px 10px;${i === activeIdx ? 'background:#ffb800;color:#fff;transform:scale(1.12);' : ''}`
            }, [cmd.icon]));
          });
        }

        const cmds = [
          { icon: '⬆️', dr: -1, dc: 0 },
          { icon: '⬇️', dr: 1, dc: 0 },
          { icon: '⬅️', dr: 0, dc: -1 },
          { icon: '➡️', dr: 0, dc: 1 }
        ];
        const controls = api.el('div', { class: 'choice-row' });
        cmds.forEach((cmd) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:68px;min-height:62px;font-size:1.6rem;' }, [cmd.icon]);
          btn.addEventListener('click', () => {
            if (running || queue.length >= 10) return;
            queue.push(cmd);
            api.sfx.click();
            drawQueue();
          });
          controls.appendChild(btn);
        });

        const undoBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '⌫ Annuler' : '⌫ Undo' });
        const clearBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🗑️ Effacer' : '🗑️ Clear' });
        const goBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: '▶️ GO !' });

        undoBtn.addEventListener('click', () => { if (!running) { queue.pop(); api.sfx.click(); drawQueue(); } });
        clearBtn.addEventListener('click', () => { if (!running) { queue = []; pup = [...lv.start]; api.sfx.click(); drawGrid(); drawQueue(); } });
        goBtn.addEventListener('click', () => {
          if (running || queue.length === 0) return;
          running = true;
          pup = [...lv.start];
          drawGrid();
          let stepIdx = 0;
          runTimer = setInterval(() => {
            if (stepIdx >= queue.length) {
              clearInterval(runTimer);
              running = false;
              drawQueue(-1);
              if (pup[0] === lv.goal[0] && pup[1] === lv.goal[1]) {
                api.sfx.step();
                fb.className = 'feedback-bar success';
                fb.textContent = fr ? '🐶 WOUF ! Le chiot a trouvé son os !' : '🐶 WOOF! Puppy reached the bone!';
                setTimeout(() => {
                  lIdx++;
                  if (lIdx >= levels.length) api.win(fr ? 'Super programmeuse ! Tes flèches ont guidé le chiot dans tous les labyrinthes !' : 'Junior Coder! Your arrow programs guided Puppy through every maze!');
                  else render();
                }, 1000);
              } else {
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? 'Presque ! Le chiot s’est arrêté avant l’os — ajoute ou corrige une flèche !' : 'Close! Puppy stopped before the bone—add or tweak a step and try again!';
              }
              return;
            }
            const cmd = queue[stepIdx];
            drawQueue(stepIdx);
            const nr = pup[0] + cmd.dr, nc = pup[1] + cmd.dc;
            const hitWall = nr < 0 || nr >= lv.size || nc < 0 || nc >= lv.size;
            const hitPuddle = lv.puddles.some(([pr, pc]) => pr === nr && pc === nc);
            if (hitWall || hitPuddle) {
              clearInterval(runTimer);
              running = false;
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = hitPuddle
                ? (fr ? `💦 Plouf à l’étape #${stepIdx + 1} ! Une flaque d’eau — corrige ton code !` : `💦 Splash at step #${stepIdx + 1}! Puppy stepped in a puddle—let's debug step #${stepIdx + 1}!`)
                : (fr ? `Aïe à l’étape #${stepIdx + 1} ! Le bord du jardin — corrige ton code !` : `Bump at step #${stepIdx + 1}! Puppy hit the garden fence—let's debug!`);
              return;
            }
            pup = [nr, nc];
            api.sfx.pop();
            drawGrid();
            stepIdx++;
          }, 420);
        });

        api.setHint(() => {
          fb.className = 'feedback-bar info';
          fb.textContent = `💡 ${lv.hint}`;
        });

        api.root.append(banner, api.el('div', { class: 'visual-box' }, [gridEl]), queueEl, controls, api.el('div', { class: 'choice-row' }, [undoBtn, clearBtn, goBtn]), fb);
        drawGrid();
        drawQueue();
      }
      render();
    }
  });

  // Puzzle 27: Shadow-Match & Rotation Studio
  register({
    num: 27,
    cat: 'spatial',
    emoji: '🗝️',
    title: 'Shadow-Match & Rotation',
    titleFr: 'Ombres & Clé Tournante',
    skill: 'Mental Rotation',
    skillFr: 'Rotation mentale',
    desc: 'Spin shapes in your mind—and rotate the magic key to unlock the tilted keyhole!',
    descFr: 'Fais tourner les formes dans ta tête, puis tourne la clé dorée pour ouvrir la serrure penchée !',
    mount(api) {
      const fr = api.isFr;
      let step = 0;

      function render() {
        api.root.innerHTML = '';
        if (step === 0) {
          api.setPrompt(fr ? 'Quelle ombre est la MÊME forme que le L rose en haut, juste tournée ?' : 'Which rotated shadow matches the exact pink L-block at the top?');
          const banner = api.el('div', { class: 'prompt-banner' }, [
            api.el('div', { class: 'round-pill', text: fr ? 'Manche 1 sur 2 : Ombre Mystère' : 'Round 1 of 2: Shadow Match' }),
            api.el('div', { text: fr ? 'Trouve l’ombre qui est EXACTEMENT la même forme, juste tournée !' : 'Find the shadow that is the EXACT SAME shape, just rotated!' })
          ]);
          const topShape = `<svg viewBox="0 0 120 120" width="110" height="110"><path d="M35 20 H60 V75 H95 V100 H35 Z" fill="#ff5fa2" stroke="#fff" stroke-width="4"/></svg>`;
          const visual = api.el('div', { class: 'visual-box', html: topShape });
          const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Imagine tourner la forme L rose dans ta tête !' : 'Imagine turning the pink L-shape clockwise!' });
          const row = api.el('div', { class: 'choice-row' });

          const opts = [
            { ok: true, svg: `<g transform="rotate(90 60 60)"><path d="M35 20 H60 V75 H95 V100 H35 Z" fill="#34254d"/></g>` },
            { ok: false, svg: `<path d="M25 20 H95 V45 H72 V100 H48 V45 H25 Z" fill="#34254d"/>` },
            { ok: false, svg: `<rect x="30" y="30" width="60" height="60" rx="8" fill="#34254d"/>` }
          ];
          opts.forEach((o) => {
            const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'padding:14px;' });
            btn.innerHTML = `<svg viewBox="0 0 120 120" width="96" height="96">${o.svg}</svg>`;
            btn.addEventListener('click', () => {
              if (o.ok) {
                btn.classList.add('correct');
                api.sfx.step();
                fb.className = 'feedback-bar success';
                fb.textContent = fr ? '🎉 Bravo ! C’est exactement la même forme en L tournée !' : '🎉 Yes! That is the exact same L-shape rotated 90°!';
                setTimeout(() => { step = 1; render(); }, 950);
              } else {
                btn.classList.add('wrong');
                api.sfx.wrong();
                fb.className = 'feedback-bar try';
                fb.textContent = fr ? 'Regarde bien — l’une est un T et l’autre est un carré !' : 'Look closely at the shape—one is a T and one is a square!';
                setTimeout(() => btn.classList.remove('wrong'), 420);
              }
            });
            row.appendChild(btn);
          });
          api.root.append(banner, visual, row, fb);
        } else {
          let angle = 0;
          const targetAngle = 135;
          api.setPrompt(fr ? 'Tourne la clé dorée jusqu’à ce qu’elle corresponde à la serrure violette, puis ouvre !' : 'Spin the golden key until it matches the tilted keyhole, then tap Unlock!');
          const banner = api.el('div', { class: 'prompt-banner' }, [
            api.el('div', { class: 'round-pill', text: fr ? 'Manche 2 sur 2 : Tourne la Clé !' : 'Round 2 of 2: Spin to Fit!' }),
            api.el('div', { text: fr ? 'Tourne la clé dorée dans le même sens que la serrure violette !' : 'Rotate the golden key until it matches the purple keyhole angle!' })
          ]);
          const stage = api.el('div', { class: 'visual-box', style: 'flex-direction:row;flex-wrap:wrap;gap:30px;' });
          const keySvg = `<path d="M60 18 A16 16 0 1 1 59.9 18 M60 50 V102 M60 80 H76 M60 94 H72" fill="none" stroke-width="10" stroke-linecap="round"/>`;
          const keyholeEl = api.el('div', {
            html: `<div style="text-align:center;font-weight:800;color:var(--ink-soft);">${fr ? 'Serrure' : 'Keyhole'}</div><svg viewBox="0 0 120 120" width="130" height="130"><g transform="rotate(${targetAngle} 60 60)" stroke="#5b2ee0">${keySvg}</g></svg>`
          });
          const userKeyEl = api.el('div');
          const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur ↺ ou ↻ pour tourner la clé dorée !' : 'Tap ↺ or ↻ to turn the golden key!' });

          function drawKey() {
            userKeyEl.innerHTML = `<div style="text-align:center;font-weight:800;color:#b87400;">${fr ? 'Ta clé' : 'Your Key'} (${angle}°)</div><svg viewBox="0 0 120 120" width="130" height="130"><g transform="rotate(${angle} 60 60)" stroke="#ffb800">${keySvg}</g></svg>`;
          }

          const leftBtn = api.el('button', { type: 'button', class: 'choice-btn', text: fr ? '↺ Gauche' : '↺ Turn Left' });
          const rightBtn = api.el('button', { type: 'button', class: 'choice-btn', text: fr ? '↻ Droite' : '↻ Turn Right' });
          const fitBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '🔓 Ouvrir !' : '🔓 Unlock!' });

          leftBtn.addEventListener('click', () => { angle = (angle + 315) % 360; api.sfx.click(); drawKey(); });
          rightBtn.addEventListener('click', () => { angle = (angle + 45) % 360; api.sfx.click(); drawKey(); });
          fitBtn.addEventListener('click', () => {
            if (angle === targetAngle) {
              api.win(fr ? 'CLIC ! Ouvert ! Tu es une championne de la rotation mentale !' : 'CLICK! Unlocked! You are a Mental Rotation Pro!');
            } else {
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? 'Pas encore tout à fait alignée — regarde vers où pointent les dents de la clé !' : 'Not quite lined up yet—compare which way the key teeth point!';
            }
          });

          stage.append(keyholeEl, userKeyEl);
          api.root.append(banner, stage, api.el('div', { class: 'choice-row' }, [leftBtn, rightBtn, fitBtn]), fb);
          drawKey();
        }
      }
      render();
    }
  });

  // Puzzle 28: Hidden-Object Storybook Scene (I-Spy)
  register({
    num: 28,
    cat: 'spatial',
    emoji: '🔍',
    title: 'Hidden-Object I-Spy Park',
    titleFr: 'Cherche et Trouve au Parc',
    skill: 'Figure-Ground',
    skillFr: 'Cherche et trouve',
    desc: 'Scan the busy park illustration to spot all 6 hidden treasures on your checklist!',
    descFr: 'Explore la grande scène du parc pour retrouver les 6 objets cachés de ta liste !',
    mount(api) {
      const fr = api.isFr;
      const items = [
        { id: 'umbrella', emoji: '☂️', label: fr ? 'Parapluie' : 'Umbrella', x: 54, y: 185 },
        { id: 'duck', emoji: '🦆', label: fr ? 'Canard' : 'Rubber Duck', x: 355, y: 170 },
        { id: 'snail', emoji: '🐌', label: fr ? 'Escargot' : 'Tiny Snail', x: 225, y: 245 },
        { id: 'apple', emoji: '🍎', label: fr ? 'Pomme rouge' : 'Red Apple', x: 118, y: 88 },
        { id: 'star', emoji: '⭐', label: fr ? 'Étoile cachée' : 'Hidden Star', x: 280, y: 46 },
        { id: 'boat', emoji: '⛵', label: fr ? 'Petit bateau' : 'Mini Boat', x: 432, y: 158 }
      ];
      const found = new Set();

      api.setPrompt(fr ? 'Trouve les 6 trésors cachés dans le parc ensoleillé !' : 'I spy 6 hidden treasures in the sunny park! Tap each one in the scene to check it off!');
      api.root.innerHTML = '';

      const banner = api.el('div', { class: 'prompt-banner' }, [
        api.el('div', { class: 'round-pill', text: fr ? 'Cherche et Trouve au Parc' : 'I-Spy Park Adventure' }),
        api.el('div', { text: fr ? 'Trouve et appuie sur les 6 objets cachés dans l’image !' : 'Find and tap all 6 hidden items in the park picture!' })
      ]);
      const checklist = api.el('div', { class: 'slot-row' });
      const sceneWrap = api.el('div', { class: 'visual-box', style: 'padding:10px;' });
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur chaque objet dès que tu le repères !' : 'Tap any hidden treasure you spot!' });

      function draw() {
        checklist.innerHTML = '';
        items.forEach((it) => {
          const ok = found.has(it.id);
          checklist.appendChild(api.el('div', {
            class: 'tile-num',
            style: `font-size:0.95rem;padding:6px 12px;${ok ? 'background:#dcffef;color:#0e8c80;text-decoration:line-through;' : ''}`
          }, [`${it.emoji} ${it.label}`]));
        });

        const hiddenSvg = items.map((it) => {
          const ok = found.has(it.id);
          return `
            <g data-id="${it.id}" style="cursor:pointer;">
              <circle cx="${it.x}" cy="${it.y}" r="22" fill="${ok ? 'rgba(31,209,150,0.32)' : 'transparent'}" stroke="${ok ? '#1fd196' : 'none'}" stroke-width="3"/>
              <text x="${it.x}" y="${it.y + 8}" text-anchor="middle" font-size="24" opacity="${ok ? 1 : 0.88}">${it.emoji}</text>
            </g>
          `;
        }).join('');

        sceneWrap.innerHTML = `
          <svg viewBox="0 0 500 280" class="svg-stage" style="max-width:600px;border:4px solid #fff;">
            <rect width="500" height="145" fill="#d9f3ff"/>
            <circle cx="445" cy="45" r="24" fill="#ffe066"/>
            <ellipse cx="180" cy="48" rx="44" ry="18" fill="#ffffff"/>
            <ellipse cx="290" cy="48" rx="38" ry="16" fill="#ffffff"/>
            <rect y="140" width="500" height="140" fill="#9de89d"/>
            <ellipse cx="395" cy="180" rx="90" ry="38" fill="#70cbff"/>
            <rect x="108" y="106" width="20" height="65" fill="#8d5b3c"/>
            <circle cx="118" cy="92" r="42" fill="#46b868"/>
            <circle cx="44" cy="200" r="32" fill="#5fd17c"/>
            <circle cx="220" cy="252" r="28" fill="#6ad986"/>
            <text x="176" y="195" font-size="26">🌷</text>
            <text x="278" y="218" font-size="26">🌼</text>
            <text x="315" y="122" font-size="24">🐦</text>
            <text x="72" y="142" font-size="22">🦋</text>
            ${hiddenSvg}
          </svg>
        `;
        sceneWrap.querySelectorAll('g[data-id]').forEach((g) => {
          g.addEventListener('click', () => {
            const id = g.getAttribute('data-id');
            if (found.has(id)) return;
            found.add(id);
            const it = items.find((x) => x.id === id);
            api.sfx.step();
            fb.className = 'feedback-bar success';
            fb.textContent = fr ? `🎉 Trouvé : ${it.label} ! (${found.size}/${items.length})` : `🎉 You found the ${it.label}! (${found.size}/${items.length})`;
            draw();
            if (found.size === items.length) {
              setTimeout(() => api.win(fr ? 'Super détective ! Tu as trouvé les 6 trésors cachés !' : 'Super Spy! You spotted every hidden object in the park!'), 650);
            }
          });
        });
      }

      api.root.append(banner, checklist, sceneWrap, fb);
      draw();
    }
  });

  // Puzzle 29: Build-From-Blueprint Blocks
  register({
    num: 29,
    cat: 'spatial',
    emoji: '🏰',
    title: 'Build-From-Blueprint Castle',
    titleFr: 'Construis le Château sur Plan',
    skill: 'Spatial Copying',
    skillFr: 'Reproduction sur grille',
    desc: 'Copy the architect’s mini castle blueprint onto your own building grid!',
    descFr: 'Reproduis exactement le petit plan du château sur ta propre grille de construction !',
    mount(api) {
      const fr = api.isFr;
      const target = [
        ['', '🚩', '', ''],
        ['', '🔺', '🔺', ''],
        ['🟦', '🟨', '🟨', '🟦'],
        ['🟦', '🚪', '🟨', '🟦']
      ];
      const board = Array.from({ length: 4 }, () => Array(4).fill(''));
      let selected = '🟦';
      let xray = false;
      const blocks = ['🟦', '🟨', '🔺', '🚪', '🚩', ''];

      api.setPrompt(fr
        ? 'Regarde le plan du château à gauche, puis place les mêmes blocs sur ta grille à droite !'
        : 'Look at the mini castle blueprint on the left, then place matching blocks on your grid on the right!');
      api.root.innerHTML = '';

      const banner = api.el('div', { class: 'prompt-banner' }, [
        api.el('div', { class: 'round-pill', text: fr ? 'Défi d’Architecte' : 'Architect Challenge' }),
        api.el('div', { text: fr ? 'Choisis un bloc ci-dessous et appuie sur ta grille pour copier le plan !' : 'Pick a block below and tap your building grid to copy the Blueprint!' })
      ]);
      const pal = api.el('div', { class: 'choice-row' });
      const stage = api.el('div', { class: 'side-by-side', style: 'max-width:680px;' });
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Commence par la rangée du bas et monte !' : 'Start from the bottom row and build up!' });

      function drawPal() {
        pal.innerHTML = '';
        blocks.forEach((b) => {
          const btn = api.el('button', {
            type: 'button',
            class: 'choice-btn' + (selected === b ? ' selected' : ''),
            style: 'min-width:68px;min-height:56px;font-size:1.4rem;'
          }, [b || '🧽']);
          btn.addEventListener('click', () => { selected = b; api.sfx.click(); drawPal(); });
          pal.appendChild(btn);
        });
      }

      function drawStage() {
        stage.innerHTML = '';
        const bpBox = api.el('div', { class: 'visual-box' }, [
          api.el('div', { text: fr ? '📐 Plan modèle' : '📐 Blueprint', style: 'font-family:Fredoka,sans-serif;font-weight:700;color:var(--purple-dark);' })
        ]);
        const bpGrid = api.el('div', { class: 'mini-grid', style: 'grid-template-columns:repeat(4,44px);' });
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            bpGrid.appendChild(api.el('div', { class: 'grid-cell', style: 'width:44px;height:44px;font-size:1.35rem;cursor:default;' }, [target[r][c]]));
          }
        }
        bpBox.appendChild(bpGrid);

        const myBox = api.el('div', { class: 'visual-box' }, [
          api.el('div', { text: fr ? '🧱 Ton Château' : '🧱 Your Castle', style: 'font-family:Fredoka,sans-serif;font-weight:700;color:var(--teal-dark);' })
        ]);
        const myGrid = api.el('div', { class: 'mini-grid', style: 'grid-template-columns:repeat(4,54px);' });
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const val = board[r][c];
            const cell = api.el('button', {
              type: 'button',
              class: 'grid-cell',
              style: `width:54px;height:54px;position:relative;${val ? 'background:#f4fffa;' : ''}`
            });
            if (val) cell.textContent = val;
            else if (xray && target[r][c]) cell.innerHTML = `<span style="opacity:0.28;">${target[r][c]}</span>`;
            cell.addEventListener('click', () => { board[r][c] = selected; api.sfx.pop(); drawStage(); });
            myGrid.appendChild(cell);
          }
        }
        myBox.appendChild(myGrid);
        stage.append(bpBox, myBox);
      }

      const xrayBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '👀 Aide Transparente' : '👀 X-Ray Peek' });
      xrayBtn.addEventListener('click', () => { xray = !xray; xrayBtn.classList.toggle('active', xray); drawStage(); });

      const checkBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '🏰 Vérifier le château !' : '🏰 Inspect Castle!' });
      checkBtn.addEventListener('click', () => {
        let diff = 0;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            if (board[r][c] !== target[r][c]) diff++;
          }
        }
        if (diff === 0) {
          api.win(fr ? 'Bravo Architecte ! Ton château correspond au plan bloc par bloc !' : 'Master Architect! Your castle matches the blueprint block for block!');
        } else {
          api.sfx.wrong();
          fb.className = 'feedback-bar try';
          fb.textContent = fr
            ? `${diff} case${diff > 1 ? 's' : ''} ne correspondent pas encore ! Essaie 👀 Aide Transparente.`
            : `${diff} spot${diff > 1 ? 's' : ''} don’t match yet! Try tapping 👀 X-Ray Peek for a gentle clue.`;
        }
      });

      api.root.append(banner, pal, stage, api.el('div', { class: 'choice-row' }, [xrayBtn, checkBtn]), fb);
      drawPal();
      drawStage();
    }
  });

  // Puzzle 30: Pipe & Train-Track Connector
  register({
    num: 30,
    cat: 'spatial',
    emoji: '🛤️',
    title: 'Train-Track Connector',
    titleFr: 'Les Rails du Petit Train',
    skill: 'Path Topology',
    skillFr: 'Chemins & Rotation',
    desc: 'Tap track tiles to rotate them 90° and connect the train station to the castle!',
    descFr: 'Appuie sur les cases pour tourner les rails et relier la gare au château !',
    mount(api) {
      const fr = api.isFr;
      function maskFor(type, rot) {
        const base = type === 'S' ? [1, 0, 1, 0] : [1, 1, 0, 0];
        const out = [0, 0, 0, 0];
        for (let i = 0; i < 4; i++) out[(i + rot) % 4] = base[i];
        return out;
      }

      const gridDef = [
        [{ t: 'C', r: 3 }, { t: 'S', r: 0 }, { t: 'C', r: 1 }],
        [{ t: 'C', r: 1 }, { t: 'C', r: 0 }, { t: 'C', r: 2 }],
        [{ t: 'S', r: 0 }, { t: 'S', r: 1 }, { t: 'C', r: 0 }]
      ];
      const rots = gridDef.map((row) => row.map((cell) => cell.r));

      api.setPrompt(fr
        ? 'Appuie sur les rails pour les faire tourner et relier le train à gauche au château à droite !'
        : 'Tap any square track tile to spin it! Connect the train on the LEFT to the castle on the RIGHT!');
      api.root.innerHTML = '';

      const banner = api.el('div', { class: 'prompt-banner' }, [
        api.el('div', { class: 'round-pill', text: fr ? 'Puzzle Rails 3×3' : '3×3 Track Puzzle' }),
        api.el('div', { text: fr ? 'Tourne les rails pour relier 🚂 Gare (milieu gauche) → 🏰 Château (milieu droite) !' : 'Tap tiles to rotate 90° and link 🚂 Station (middle left) → 🏰 Castle (middle right)!' })
      ]);
      const stage = api.el('div', { class: 'visual-box', style: 'flex-direction:row;align-items:center;gap:12px;' });
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur une case pour tourner le rail !' : 'Tap any track piece to rotate it!' });

      function tileSVG(type, rot, lit) {
        const stroke = lit ? '#1fd196' : '#7c4dff';
        const shape = type === 'S'
          ? `<line x1="35" y1="0" x2="35" y2="70" stroke="${stroke}" stroke-width="12" stroke-linecap="butt"/>`
          : `<path d="M35 0 A35 35 0 0 0 70 35" fill="none" stroke="${stroke}" stroke-width="12"/>`;
        return `<svg viewBox="0 0 70 70" width="66" height="66"><g transform="rotate(${rot * 90} 35 35)">${shape}</g></svg>`;
      }

      function checkConnected() {
        const visited = new Set();
        const m0 = maskFor(gridDef[1][0].t, rots[1][0]);
        if (!m0[3]) return { ok: false, lit: visited };
        const q = [[1, 0]];
        visited.add('1,0');
        const dirs = [[-1, 0, 0, 2], [0, 1, 1, 3], [1, 0, 2, 0], [0, -1, 3, 1]];
        while (q.length) {
          const [r, c] = q.shift();
          const m = maskFor(gridDef[r][c].t, rots[r][c]);
          for (const [dr, dc, outD, inD] of dirs) {
            if (!m[outD]) continue;
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= 3 || nc < 0 || nc >= 3) continue;
            const key = `${nr},${nc}`;
            if (visited.has(key)) continue;
            const nm = maskFor(gridDef[nr][nc].t, rots[nr][nc]);
            if (nm[inD]) { visited.add(key); q.push([nr, nc]); }
          }
        }
        const endMask = maskFor(gridDef[1][2].t, rots[1][2]);
        return { ok: visited.has('1,2') && Boolean(endMask[1]), lit: visited };
      }

      function draw() {
        const { lit } = checkConnected();
        stage.innerHTML = '';
        stage.appendChild(api.el('div', { text: '🚂➡️', style: 'font-size:2rem;' }));
        const grid = api.el('div', { class: 'mini-grid', style: 'grid-template-columns:repeat(3,72px);' });
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const isLit = lit.has(`${r},${c}`);
            const btn = api.el('button', {
              type: 'button',
              class: 'grid-cell',
              style: `width:72px;height:72px;padding:0;overflow:hidden;${isLit ? 'background:#e9fff6;border-color:#1fd196;' : ''}`
            });
            btn.innerHTML = tileSVG(gridDef[r][c].t, rots[r][c], isLit);
            btn.addEventListener('click', () => {
              rots[r][c] = (rots[r][c] + 1) % 4;
              api.sfx.click();
              draw();
              if (checkConnected().ok) {
                fb.className = 'feedback-bar success';
                fb.textContent = fr ? '🚂 TCHOU-TCHOU ! Les rails mènent jusqu’au château !' : '🚂 CHOO-CHOO! Track connected all the way to the castle!';
                setTimeout(() => api.win(fr ? 'En voiture ! Ton train a rejoint le château !' : 'All aboard! Your train track reached the castle!'), 850);
              }
            });
            grid.appendChild(btn);
          }
        }
        stage.append(grid, api.el('div', { text: '➡️🏰', style: 'font-size:2rem;' }));
      }

      api.root.append(banner, stage, fb);
      draw();
    }
  });
})();
