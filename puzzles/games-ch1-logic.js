// Chapter 1: Executive Function & Logic (Puzzles 1–6) — Bilingual EN / FR
(() => {
  const { register } = window.PG;

  // Puzzle 1: The Rule-Switch Sorting Factory
  register({
    num: 1,
    cat: 'logic',
    emoji: '🏭',
    title: 'Rule-Switch Sorting Factory',
    titleFr: 'L’Usine de Tri Magique',
    skill: 'Rule Switching',
    skillFr: 'Changer de règle',
    desc: 'Sort toys by COLOR—then switch fast when the factory sign flips to SHAPE!',
    descFr: 'Trie les jouets par COULEUR, puis change vite quand le panneau passe à la FORME !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        {
          mode: 'color',
          banner: fr ? 'Manche 1 : Trie par COULEUR ! Mets chaque jouet dans le bon bac.' : 'Round 1: Sort by COLOR! Put each toy into the matching color bin.',
          bins: [
            { id: 'pink', label: fr ? 'Bac Rose' : 'Pink Bin', bg: '#ffe0ef', border: '#ff5fa2', emoji: '🩷' },
            { id: 'blue', label: fr ? 'Bac Bleu' : 'Blue Bin', bg: '#dff2ff', border: '#389bff', emoji: '💙' }
          ],
          items: [
            { shape: '⭐', color: 'pink', name: fr ? 'Étoile Rose' : 'Pink Star', tint: '#ff5fa2' },
            { shape: '🚀', color: 'blue', name: fr ? 'Fusée Bleue' : 'Blue Rocket', tint: '#389bff' },
            { shape: '🦆', color: 'pink', name: fr ? 'Canard Rose' : 'Pink Duck', tint: '#ff5fa2' },
            { shape: '⭐', color: 'blue', name: fr ? 'Étoile Bleue' : 'Blue Star', tint: '#389bff' }
          ]
        },
        {
          mode: 'shape',
          banner: fr ? '🔔 CHANGEMENT ! Trie maintenant par FORME — oublie la couleur !' : '🔔 SWITCHEROO! Now sort by SHAPE—ignore the color!',
          bins: [
            { id: '⭐', label: fr ? 'Étoiles seulement' : 'Stars Only', bg: '#fff6d6', border: '#ffb800', emoji: '⭐' },
            { id: '🚀', label: fr ? 'Fusées seulement' : 'Rockets Only', bg: '#efe8ff', border: '#7c4dff', emoji: '🚀' }
          ],
          items: [
            { shape: '🚀', color: 'pink', name: fr ? 'Fusée Rose' : 'Pink Rocket', tint: '#ff5fa2' },
            { shape: '⭐', color: 'blue', name: fr ? 'Étoile Bleue' : 'Blue Star', tint: '#389bff' },
            { shape: '⭐', color: 'pink', name: fr ? 'Étoile Rose' : 'Pink Star', tint: '#ff5fa2' },
            { shape: '🚀', color: 'blue', name: fr ? 'Fusée Bleue' : 'Blue Rocket', tint: '#389bff' }
          ]
        },
        {
          mode: 'double',
          banner: fr ? 'Manche 3 : Double indice ! Mets SEULEMENT les GRANDES ÉTOILES dans la caisse dorée !' : 'Round 3: Double Clue! Put ONLY BIG STARS in the Golden Crate!',
          bins: [
            { id: 'yes', label: fr ? 'Caisse Dorée (GRANDE ⭐)' : 'Golden Crate (BIG ⭐)', bg: '#fff3c4', border: '#ffb800', emoji: '🏆' },
            { id: 'no', label: fr ? 'Autres jouets' : 'Other Toys', bg: '#f1edff', border: '#a389f5', emoji: '📦' }
          ],
          items: [
            { shape: '⭐', big: true, name: fr ? 'Grande Étoile' : 'Big Star', tint: '#ffb800', ans: 'yes' },
            { shape: '⭐', big: false, name: fr ? 'Petite Étoile' : 'Tiny Star', tint: '#ff5fa2', ans: 'no' },
            { shape: '🚀', big: true, name: fr ? 'Grande Fusée' : 'Big Rocket', tint: '#389bff', ans: 'no' },
            { shape: '⭐', big: true, name: fr ? 'Grande Étoile' : 'Big Star', tint: '#7c4dff', ans: 'yes' }
          ]
        }
      ];

      let rIdx = 0;
      let iIdx = 0;

      function render() {
        const round = rounds[rIdx];
        const item = round.items[iIdx];
        api.setPrompt(round.banner);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Manche ${rIdx + 1} sur ${rounds.length} • Jouet ${iIdx + 1}/${round.items.length}` : `Round ${rIdx + 1} of ${rounds.length} • Toy ${iIdx + 1}/${round.items.length}` }),
          api.el('div', { text: round.banner })
        ]);

        const conveyor = api.el('div', { class: 'visual-box' });
        const toyBadge = api.el('div', {
          style: `width:136px;height:128px;border-radius:28px;background:${item.tint}22;border:4px solid ${item.tint};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 10px 22px rgba(0,0,0,0.08);`
        }, [
          api.el('div', { text: item.shape, style: `font-size:${item.big === false ? '2rem' : '3.6rem'};line-height:1;` }),
          api.el('div', { text: item.name, style: `font-family:Fredoka,sans-serif;font-weight:700;color:${item.tint};font-size:0.95rem;` })
        ]);
        conveyor.appendChild(api.el('div', { text: fr ? 'Appuie sur le bon bac pour ce jouet :' : 'Tap the right bin for this toy:', style: 'font-weight:800;color:var(--ink-soft);' }));
        conveyor.appendChild(toyBadge);

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Regarde bien la règle ci-dessus !' : 'Look closely at the rule sign above!' });

        const binRow = api.el('div', { class: 'choice-row' });
        round.bins.forEach((bin) => {
          const btn = api.el('button', {
            type: 'button',
            class: 'choice-btn',
            style: `background:${bin.bg};border-color:${bin.border};min-width:190px;min-height:92px;`
          }, [
            api.el('span', { class: 'emoji', text: bin.emoji }),
            api.el('span', { class: 'label', text: bin.label })
          ]);
          btn.addEventListener('click', () => {
            const expected = round.mode === 'color' ? item.color : round.mode === 'shape' ? item.shape : item.ans;
            if (bin.id === expected) {
              btn.classList.add('correct');
              api.sfx.step();
              iIdx++;
              if (iIdx >= round.items.length) {
                iIdx = 0;
                rIdx++;
                if (rIdx >= rounds.length) {
                  api.win(fr ? 'Bravo ! Ton cerveau est super agile, tu as réussi tous les tris !' : 'Super flexible brain! You mastered every factory rule switch!');
                  return;
                }
                api.speak(fr ? 'Changement de règle ! Regarde le nouveau panneau !' : 'Switcheroo! Check the new rule sign!');
              }
              setTimeout(render, 420);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = round.mode === 'shape'
                ? (fr ? `Oups ! Regarde le panneau : on trie par FORME maintenant !` : `Oops! Look at the sign—we switched to SHAPE now! Is ${item.name} a star or rocket?`)
                : (fr ? `Bien essayé ! Vérifie la règle pour ${item.name}.` : `Good try! Check the rule sign carefully for ${item.name}!`);
              api.speak(fb.textContent);
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          binRow.appendChild(btn);
        });

        api.setHint(() => {
          fb.className = 'feedback-bar info';
          fb.textContent = (fr ? 'Indice : ' : 'Hint: ') + round.banner;
          api.speak(round.banner);
        });

        api.root.append(banner, conveyor, binRow, fb);
      }

      render();
    }
  });

  // Puzzle 2: The Sleepy Dragon's Stop-and-Go Path
  register({
    num: 2,
    cat: 'logic',
    emoji: '🐉',
    title: "Sleepy Dragon's Stop-and-Go",
    titleFr: '1-2-3 Dragon Endormi',
    skill: 'Self-Control',
    skillFr: 'Maîtrise de soi',
    desc: 'Tiptoe past the snoozing dragon on GREEN and freeze still on PURPLE!',
    descFr: 'Avance sur la pointe des pieds quand c’est VERT et reste immobile quand c’est VIOLET !',
    mount(api) {
      const fr = api.isFr;
      let step = 0;
      const goal = 7;
      let isGo = true;
      let timer = null;
      let running = true;
      let reverseMode = false;

      api.root.innerHTML = '';
      const banner = api.el('div', { class: 'prompt-banner' });
      const visual = api.el('div', { class: 'visual-box' });
      const lantern = api.el('div', {
        style: 'padding:14px 28px;border-radius:999px;font-family:Fredoka,sans-serif;font-size:1.5rem;font-weight:700;border:4px solid #fff;box-shadow:0 8px 20px rgba(0,0,0,0.12);transition:all 0.2s ease;'
      });
      const pathRow = api.el('div', { class: 'slot-row' });
      const dragon = api.el('div', { style: 'font-size:3.2rem;transition:transform 0.2s ease;' });
      const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Attends le signal pour avancer !' : 'Wait for the Go signal, then tap Tiptoe!' });

      const tapBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '👣 Avancer tout doucement !' : '👣 Tiptoe Forward!' });
      const modeBtn = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '🔀 Mode Inversé Rigolo' : '🔀 Try Silly Reverse Mode' });

      function updateView() {
        const prompt = reverseMode
          ? (fr ? 'Mode inversé ! Avance quand le dragon RONFLE 😴 — STOP quand l’oiseau CHANTE 🐦 !' : 'Silly Reverse Mode! Tiptoe when the dragon SNORES 😴 — FREEZE when the bird CHIRPS 🐦!')
          : (fr ? 'Appuie sur 🟢 VERT (« Avance ! »). Ne bouge plus sur 🟣 VIOLET (« Statue ! ») !' : 'Tap Tiptoe on 🟢 GREEN ("Tiptoe!"). Keep hands still on 🟣 PURPLE ("Freeze!")!');
        banner.innerHTML = `<div class="round-pill">${fr ? `Pas : ${step} sur ${goal}` : `Steps: ${step} of ${goal}`}</div><div>${prompt}</div>`;
        api.setPrompt(prompt);

        if (!reverseMode) {
          lantern.style.background = isGo ? '#24d694' : '#8e5bff';
          lantern.style.color = '#ffffff';
          lantern.textContent = isGo ? (fr ? '🟢 AVANCE !' : '🟢 TIPTOE!') : (fr ? '🟣 STATUE !' : '🟣 FREEZE!');
          dragon.textContent = isGo ? '🐉💤' : '🐉👀';
        } else {
          lantern.style.background = isGo ? '#38b6ff' : '#ff7a59';
          lantern.style.color = '#ffffff';
          lantern.textContent = isGo ? (fr ? '😴 LE DRAGON RONFLE (GO !)' : '😴 DRAGON SNORES (GO!)') : (fr ? '🐦 L’OISEAU CHANTE (STOP !)' : '🐦 BIRD CHIRPS (FREEZE!)');
          dragon.textContent = isGo ? '🐉💤' : '🐦🎶';
        }

        pathRow.innerHTML = '';
        for (let i = 0; i <= goal; i++) {
          const tile = api.el('div', {
            class: 'grid-cell',
            style: `width:52px;height:52px;font-size:1.45rem;${i === step ? 'background:#fff4cc;border-color:#ffb800;transform:scale(1.1);' : i === goal ? 'background:#ffe8f4;border-color:#ff5fa2;' : ''}`
          }, [i === step ? '🛡️' : i === goal ? '🧁' : i < step ? '✨' : '·']);
          pathRow.appendChild(tile);
        }
      }

      function scheduleNext() {
        if (!running) return;
        const wait = 1500 + Math.floor(Math.random() * 1400);
        timer = setTimeout(() => {
          if (!running) return;
          isGo = !isGo;
          updateView();
          api.sfx.click();
          scheduleNext();
        }, wait);
      }

      tapBtn.addEventListener('click', () => {
        if (!running) return;
        if (isGo) {
          step++;
          api.sfx.step();
          fb.className = 'feedback-bar success';
          fb.textContent = fr ? 'Super pas tout doux ! Continue de surveiller la lanterne !' : 'Nice quiet step! Keep watching the lantern!';
          updateView();
          if (step >= goal) {
            running = false;
            clearTimeout(timer);
            api.win(fr ? 'Youpi ! Tu as dépassé le dragon sans le réveiller et gagné les cupcakes !' : 'Hooray! You tiptoed past the sleepy dragon and got the cupcakes!');
          }
        } else {
          api.sfx.wrong();
          step = Math.max(0, step - 1);
          fb.className = 'feedback-bar try';
          fb.textContent = fr ? 'Oups ! Le dragon a ouvert un œil ! Recule d’une case et attends le signal !' : 'Whoa! The dragon peeked! Step back 1 square and wait for GO!';
          updateView();
        }
      });

      modeBtn.addEventListener('click', () => {
        reverseMode = !reverseMode;
        step = 0;
        isGo = true;
        modeBtn.textContent = reverseMode
          ? (fr ? '🟢 Retour au mode classique' : '🟢 Back to Classic Mode')
          : (fr ? '🔀 Mode Inversé Rigolo' : '🔀 Try Silly Reverse Mode');
        fb.className = 'feedback-bar info';
        fb.textContent = reverseMode
          ? (fr ? 'Défi inversé : avance au ronflement, stop au chant !' : 'Brain stretch! Go on Snore, Freeze on Bird!')
          : (fr ? 'Mode classique : Vert pour avancer, Violet pour stopper !' : 'Classic Mode: Go on Green, Freeze on Purple!');
        updateView();
      });

      function onKey(e) {
        if (e.code === 'Space') {
          e.preventDefault();
          tapBtn.click();
        }
      }
      window.addEventListener('keydown', onKey);
      api.onCleanup(() => {
        running = false;
        clearTimeout(timer);
        window.removeEventListener('keydown', onKey);
      });

      visual.append(dragon, lantern, pathRow);
      api.root.append(banner, visual, api.el('div', { class: 'choice-row' }, [tapBtn, modeBtn]), fb);
      updateView();
      scheduleNext();
    }
  });

  // Puzzle 3: Three-Clue Mystery Box
  register({
    num: 3,
    cat: 'logic',
    emoji: '🎁',
    title: 'Three-Clue Mystery Box',
    titleFr: 'La Boîte Mystère (3 Indices)',
    skill: 'Deductive Logic',
    skillFr: 'Déduction',
    desc: 'Read 3 clues, cross out suspects, and guess what is hiding in the Mystery Box!',
    descFr: 'Lis 3 indices, élimine les suspects et devine ce qui se cache dans la boîte !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        {
          title: fr ? 'Animal Mystère' : 'Mystery Animal',
          clues: fr
            ? ['1. Je ne vis PAS dans l’océan.', '2. J’ai des plumes.', '3. Je ne sais pas voler, et j’adore la neige !']
            : ['1. I do NOT live in the ocean.', '2. I have feathers.', '3. I cannot fly, and I love snow!'],
          answer: 'penguin',
          items: [
            { id: 'owl', emoji: '🦉', label: fr ? 'Hibou' : 'Owl' },
            { id: 'frog', emoji: '🐸', label: fr ? 'Grenouille' : 'Frog' },
            { id: 'bunny', emoji: '🐰', label: fr ? 'Lapin' : 'Bunny' },
            { id: 'whale', emoji: '🐳', label: fr ? 'Baleine' : 'Whale' },
            { id: 'fox', emoji: '🦊', label: fr ? 'Renard' : 'Fox' },
            { id: 'penguin', emoji: '🐧', label: fr ? 'Manchot' : 'Penguin' }
          ]
        },
        {
          title: fr ? 'Véhicule Mystère' : 'Mystery Vehicle',
          clues: fr
            ? ['1. J’ai des roues.', '2. Je n’ai PAS de sirène.', '3. J’ai seulement DEUX roues !']
            : ['1. I have wheels.', '2. I do NOT have a loud siren.', '3. I have only TWO wheels!'],
          answer: 'bike',
          items: [
            { id: 'bus', emoji: '🚌', label: 'Bus' },
            { id: 'boat', emoji: '⛵', label: fr ? 'Voilier' : 'Sailboat' },
            { id: 'heli', emoji: '🚁', label: fr ? 'Hélicoptère' : 'Helicopter' },
            { id: 'bike', emoji: '🚲', label: fr ? 'Vélo' : 'Bicycle' },
            { id: 'fire', emoji: '🚒', label: fr ? 'Camion de pompiers' : 'Fire Truck' },
            { id: 'sub', emoji: '🚤', label: fr ? 'Bateau' : 'Boat' }
          ]
        }
      ];

      let rIdx = 0;
      let crossMode = false;
      let crossed = new Set();

      function render() {
        const round = rounds[rIdx];
        crossed = new Set();
        const fullPrompt = `${round.title} ! ${round.clues.join(' ')}`;
        api.setPrompt(fullPrompt);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Énigme ${rIdx + 1} sur ${rounds.length} • ${round.title}` : `Round ${rIdx + 1} of ${rounds.length} • ${round.title}` }),
          ...round.clues.map((c) => {
            const p = api.el('div', { text: c, style: 'cursor:pointer;margin:4px 0;' });
            p.addEventListener('click', () => api.speak(c));
            return p;
          })
        ]);

        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur ta réponse — ou active le mode Éliminer !' : 'Tap your answer—or switch to Cross-Out mode to eliminate clues!' });

        const toggleBtn = api.el('button', {
          type: 'button',
          class: 'icon-btn' + (crossMode ? ' active' : ''),
          text: crossMode
            ? (fr ? '❌ Mode Éliminer ACTIVÉ (appuie pour deviner)' : '❌ Cross-Out Mode ON (tap to switch to Guess)')
            : (fr ? '🕵️ Activer le mode Éliminer' : '🕵️ Turn On Cross-Out Mode')
        });
        toggleBtn.addEventListener('click', () => {
          crossMode = !crossMode;
          toggleBtn.classList.toggle('active', crossMode);
          toggleBtn.textContent = crossMode
            ? (fr ? '❌ Mode Éliminer ACTIVÉ (appuie pour deviner)' : '❌ Cross-Out Mode ON (tap to switch to Guess)')
            : (fr ? '🕵️ Activer le mode Éliminer' : '🕵️ Turn On Cross-Out Mode');
          fb.textContent = crossMode
            ? (fr ? 'Appuie sur ceux qui ne correspondent PAS aux indices !' : 'Tap suspects that do NOT match a clue to dim them!')
            : (fr ? 'Appuie maintenant sur le bon suspect !' : 'Now tap the final suspect to open the Mystery Box!');
        });

        const row = api.el('div', { class: 'choice-row' });
        round.items.forEach((item) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:118px;min-height:96px;' }, [
            api.el('span', { class: 'emoji', text: item.emoji }),
            api.el('span', { class: 'label', text: item.label })
          ]);
          btn.addEventListener('click', () => {
            if (crossMode) {
              api.sfx.click();
              if (crossed.has(item.id)) crossed.delete(item.id);
              else crossed.add(item.id);
              btn.classList.toggle('dimmed', crossed.has(item.id));
              return;
            }
            if (item.id === round.answer) {
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? `🎉 Trouvé ! C’était : ${item.label} !` : `🎉 You solved it! It was the ${item.label}!`;
              api.speak(fb.textContent);
              setTimeout(() => {
                rIdx++;
                if (rIdx >= rounds.length) {
                  api.win(fr ? 'Super détective ! Tu as ouvert les deux boîtes mystères !' : 'Brilliant detective work! You cracked both Mystery Boxes!');
                } else {
                  render();
                }
              }, 1000);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? `Hmm, vérifie bien les 3 indices pour ${item.label} !` : `Hmm, check all 3 clues for ${item.label}—does it match every single clue?`;
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        api.setHint(() => {
          const hint = rIdx === 0
            ? (fr ? 'Indice : Seuls le Hibou et le Manchot ont des plumes... lequel adore la neige ?' : 'Hint: Only the Owl and Penguin have feathers—which one loves snow?')
            : (fr ? 'Indice : Cherche des roues, pas de sirène, et compte DEUX roues !' : 'Hint: Look for wheels, no siren, and count to TWO wheels!');
          fb.className = 'feedback-bar info';
          fb.textContent = hint;
          api.speak(hint);
        });

        api.root.append(banner, toggleBtn, row, fb);
      }

      render();
    }
  });

  // Puzzle 4: Mix-Up Comic Strip
  register({
    num: 4,
    cat: 'logic',
    emoji: '🎞️',
    title: 'Mix-Up Comic Strip',
    titleFr: 'Bande Dessinée Mélangée',
    skill: 'Story Sequencing',
    skillFr: 'Ordre logique',
    desc: 'Put scrambled comic panels in 1-2-3-4 order so the story makes sense!',
    descFr: 'Remets les 4 images de la BD dans le bon ordre (1-2-3-4) !',
    mount(api) {
      const fr = api.isFr;
      const stories = [
        {
          name: fr ? 'Le Tournesol Géant' : 'The Giant Sunflower',
          panels: [
            { id: 0, emoji: '🌱✋', text: fr ? 'Planter la graine' : 'Plant tiny seed' },
            { id: 1, emoji: '🌧️🌱', text: fr ? 'La pluie arrose' : 'Rain waters sprout' },
            { id: 2, emoji: '☀️🌿', text: fr ? 'La tige pousse' : 'Tall green stem grows' },
            { id: 3, emoji: '🌻😊', text: fr ? 'La fleur s’ouvre !' : 'Big sunflower blooms!' }
          ],
          order: [2, 0, 3, 1]
        },
        {
          name: fr ? 'Le Bain du Chiot Boueux' : 'Muddy Puppy Bath',
          panels: [
            { id: 0, emoji: '🐶💦', text: fr ? 'Saut dans la boue' : 'Puppy jumps in mud' },
            { id: 1, emoji: '🐾🏠', text: fr ? 'Pattes sales dedans' : 'Muddy paws in house' },
            { id: 2, emoji: '🛁🫧', text: fr ? 'Bain plein de bulles' : 'Soapy bubble bath' },
            { id: 3, emoji: '🐶😴', text: fr ? 'Chiot propre dort !' : 'Clean puppy naps!' }
          ],
          order: [3, 1, 0, 2]
        }
      ];

      let sIdx = 0;

      function render() {
        const story = stories[sIdx];
        const placed = [null, null, null, null];
        let picked = null;
        api.setPrompt(fr
          ? `Histoire ${sIdx + 1} : ${story.name}. Appuie sur une image puis sur la case 1, 2, 3 ou 4 !`
          : `Story ${sIdx + 1}: ${story.name}. Tap a comic card, then tap slot 1, 2, 3, or 4 to put the story in order!`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `BD ${sIdx + 1} sur ${stories.length} : ${story.name}` : `Comic ${sIdx + 1} of ${stories.length}: ${story.name}` }),
          api.el('div', { text: fr ? 'Appuie sur une carte en bas, puis sur sa case (1 → 2 → 3 → 4) !' : 'Tap a card below, then tap its numbered slot (1 → 2 → 3 → 4)!' })
        ]);

        const slotRow = api.el('div', { class: 'slot-row' });
        const poolRow = api.el('div', { class: 'choice-row' });
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Que se passe-t-il EN PREMIER ?' : 'What happens FIRST in this story?' });

        function redraw() {
          slotRow.innerHTML = '';
          for (let i = 0; i < 4; i++) {
            const p = placed[i];
            const slot = api.el('div', {
              class: 'drop-slot' + (p ? ' filled' : picked !== null ? ' highlight' : ''),
              style: 'width:142px;min-height:112px;text-align:center;'
            }, p ? [
              api.el('div', { text: `#${i + 1}`, style: 'font-size:0.8rem;color:var(--mint-dark);' }),
              api.el('div', { text: p.emoji, style: 'font-size:2rem;' }),
              api.el('div', { text: p.text, style: 'font-size:0.88rem;line-height:1.2;' })
            ] : [
              api.el('div', { text: `${i + 1}`, style: 'font-size:1.7rem;' }),
              api.el('div', { text: i === 0 ? (fr ? 'Début' : 'First') : i === 3 ? (fr ? 'Fin' : 'Last') : (fr ? 'Ensuite' : 'Next'), style: 'font-size:0.82rem;color:var(--ink-soft);' })
            ]);
            slot.addEventListener('click', () => {
              if (picked !== null) {
                const existingIdx = placed.findIndex((x) => x && x.id === picked.id);
                if (existingIdx !== -1) placed[existingIdx] = null;
                placed[i] = picked;
                picked = null;
                api.sfx.pop();
                redraw();
              } else if (placed[i]) {
                placed[i] = null;
                api.sfx.click();
                redraw();
              }
            });
            slotRow.appendChild(slot);
          }

          poolRow.innerHTML = '';
          story.order.forEach((panelId) => {
            const panel = story.panels.find((p) => p.id === panelId);
            const isUsed = placed.some((x) => x && x.id === panel.id);
            const btn = api.el('button', {
              type: 'button',
              class: 'choice-btn' + (picked && picked.id === panel.id ? ' selected' : '') + (isUsed ? ' dimmed' : ''),
              style: 'width:150px;min-height:102px;'
            }, [
              api.el('span', { class: 'emoji', text: panel.emoji }),
              api.el('span', { class: 'label', text: panel.text })
            ]);
            btn.disabled = isUsed;
            btn.addEventListener('click', () => {
              api.sfx.click();
              const nextEmpty = placed.indexOf(null);
              if (picked && picked.id === panel.id && nextEmpty !== -1) {
                placed[nextEmpty] = panel;
                picked = null;
              } else {
                picked = panel;
                fb.textContent = fr ? `Choisi : « ${panel.text} » — appuie sur la case 1, 2, 3 ou 4 !` : `Selected "${panel.text}" — now tap slot 1, 2, 3, or 4!`;
              }
              redraw();
            });
            poolRow.appendChild(btn);
          });
        }

        const checkBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '✅ Lire ma BD !' : '✅ Play My Comic!' });
        checkBtn.addEventListener('click', () => {
          if (placed.some((x) => x === null)) {
            api.sfx.wrong();
            fb.className = 'feedback-bar try';
            fb.textContent = fr ? 'Remplis d’abord les 4 cases !' : 'Fill all 4 comic slots first!';
            return;
          }
          const ok = placed.every((p, idx) => p.id === idx);
          if (ok) {
            api.sfx.step();
            fb.className = 'feedback-bar success';
            fb.textContent = (fr ? '🎬 Parfait ! ' : '🎬 Perfect order! ') + placed.map((p) => p.text).join(' → ');
            api.speak(placed.map((p) => p.text).join(fr ? '. Ensuite, ' : '. Then '));
            setTimeout(() => {
              sIdx++;
              if (sIdx >= stories.length) {
                api.win(fr ? 'Bravo ! Tu sais remettre toutes les histoires dans l’ordre !' : 'You are a master comic-strip storyteller!');
              } else {
                render();
              }
            }, 1500);
          } else {
            api.sfx.wrong();
            fb.className = 'feedback-bar try';
            fb.textContent = fr ? 'Presque ! Appuie sur une image en haut pour l’enlever et vérifie le début et la fin !' : 'Almost! Tap any card in the top row to remove it and check what happens FIRST and LAST!';
          }
        });

        api.setHint(() => {
          fb.className = 'feedback-bar info';
          fb.textContent = fr
            ? `Indice : Commence par « ${story.panels[0].text} » en #1 et termine par « ${story.panels[3].text} » en #4 !`
            : `Hint: Start with "${story.panels[0].text}" in slot #1 and end with "${story.panels[3].text}" in slot #4!`;
        });

        api.root.append(banner, slotRow, poolRow, checkBtn, fb);
        redraw();
      }

      render();
    }
  });

  // Puzzle 5: Seesaw Balance Scale
  register({
    num: 5,
    cat: 'logic',
    emoji: '⚖️',
    title: 'Seesaw Balance Scale',
    titleFr: 'La Balançoire Équilibrée',
    skill: 'Equivalence Logic',
    skillFr: 'Équilibre & Logique',
    desc: 'Use the weight clues to balance the wooden park seesaw!',
    descFr: 'Utilise les indices de poids pour mettre la balançoire bien droite !',
    mount(api) {
      const fr = api.isFr;
      const levels = [
        {
          clue: fr ? 'Indice : 1 🍉 Pastèque pèse autant que 2 🍎 Pommes.' : 'Clue: 1 🍉 Watermelon weighs the SAME as 2 🍎 Apples.',
          leftIcons: '🍉 🍉',
          leftWeight: 4,
          rightEmoji: '🍎',
          rightName: fr ? 'Pommes' : 'Apples',
          unitWeight: 1,
          prompt: fr ? 'Combien de 🍎 Pommes équilibrent 2 🍉 Pastèques ?' : 'How many 🍎 Apples balance 2 🍉 Watermelons?'
        },
        {
          clue: fr ? 'Indice : 1 🐶 Chiot pèse autant que 2 🐱 Chatons.' : 'Clue: 1 🐶 Puppy weighs the SAME as 2 🐱 Kittens.',
          leftIcons: '🐶 + 🐱',
          leftWeight: 3,
          rightEmoji: '🐱',
          rightName: fr ? 'Chatons' : 'Kittens',
          unitWeight: 1,
          prompt: fr ? 'Combien de 🐱 Chatons équilibrent 1 Chiot + 1 Chaton ?' : 'How many 🐱 Kittens balance 1 Puppy + 1 Kitten?'
        },
        {
          clue: fr ? 'Indice : 1 🧸 Ours = 3 🍓 Fraises.' : 'Clue: 1 🧸 Bear = 3 🍓 Strawberries.',
          leftIcons: '🧸 🧸',
          leftWeight: 6,
          rightEmoji: '🍓',
          rightName: fr ? 'Fraises' : 'Strawberries',
          unitWeight: 1,
          prompt: fr ? 'Combien de 🍓 Fraises équilibrent 2 🧸 Ours ?' : 'How many 🍓 Strawberries balance 2 🧸 Bears?'
        }
      ];

      let lIdx = 0;

      function render() {
        const lv = levels[lIdx];
        let count = 0;
        api.setPrompt(`${lv.clue} ${lv.prompt}`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Niveau ${lIdx + 1} sur ${levels.length}` : `Level ${lIdx + 1} of ${levels.length}` }),
          api.el('div', { text: lv.clue, style: 'color:var(--purple-dark);margin-bottom:4px;' }),
          api.el('div', { text: lv.prompt })
        ]);

        const visual = api.el('div', { class: 'visual-box' });
        const svgWrap = api.el('div', { style: 'width:100%;max-width:540px;' });
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? `Appuie sur + pour ajouter des ${lv.rightName} jusqu’à l’équilibre !` : `Tap + to add ${lv.rightName} until the seesaw is level!` });

        function drawScale() {
          const diff = count * lv.unitWeight - lv.leftWeight;
          const angle = Math.max(-16, Math.min(16, diff * 5));
          const balanced = diff === 0;
          const rightIcons = count === 0 ? '?' : lv.rightEmoji.repeat(count);
          svgWrap.innerHTML = `
            <svg viewBox="0 0 520 210" class="svg-stage">
              <rect x="0" y="175" width="520" height="35" rx="12" fill="#d9f7df" />
              <polygon points="260,122 225,180 295,180" fill="#ffb800" stroke="#d48c00" stroke-width="4"/>
              <g transform="rotate(${angle} 260 122)">
                <rect x="65" y="114" width="390" height="16" rx="8" fill="${balanced ? '#1fd196' : '#8e63ff'}" stroke="#ffffff" stroke-width="3"/>
                <rect x="75" y="64" width="160" height="48" rx="14" fill="#ffffff" stroke="#e4d4ff" stroke-width="3"/>
                <text x="155" y="95" text-anchor="middle" font-size="22" font-family="Fredoka,sans-serif" fill="#34254d">${lv.leftIcons}</text>
                <rect x="285" y="64" width="160" height="48" rx="14" fill="#ffffff" stroke="${balanced ? '#1fd196' : '#ffd86b'}" stroke-width="3"/>
                <text x="365" y="95" text-anchor="middle" font-size="${count > 5 ? 18 : 22}" font-family="Fredoka,sans-serif" fill="#34254d">${rightIcons}</text>
              </g>
              <circle cx="260" cy="122" r="10" fill="#ffffff" stroke="#d48c00" stroke-width="4"/>
            </svg>
          `;
        }

        const controls = api.el('div', { class: 'choice-row' });
        const minusBtn = api.el('button', { type: 'button', class: 'choice-btn', text: fr ? `➖ Enlever 1 ${lv.rightEmoji}` : `➖ Take 1 ${lv.rightEmoji}` });
        const countTag = api.el('div', { class: 'brand-pill', text: `0 ${lv.rightName}` });
        const plusBtn = api.el('button', { type: 'button', class: 'choice-btn', text: fr ? `➕ Ajouter 1 ${lv.rightEmoji}` : `➕ Add 1 ${lv.rightEmoji}` });
        const checkBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '⚖️ Vérifier l’équilibre !' : '⚖️ Check Balance!' });

        minusBtn.addEventListener('click', () => {
          if (count > 0) {
            count--;
            api.sfx.click();
            countTag.textContent = `${count} ${lv.rightName}`;
            drawScale();
          }
        });
        plusBtn.addEventListener('click', () => {
          if (count < 9) {
            count++;
            api.sfx.pop();
            countTag.textContent = `${count} ${lv.rightName}`;
            drawScale();
          }
        });
        checkBtn.addEventListener('click', () => {
          if (count * lv.unitWeight === lv.leftWeight) {
            api.sfx.step();
            fb.className = 'feedback-bar success';
            fb.textContent = fr ? `🎉 Parfait équilibre ! ${count} ${lv.rightName} mettent la balançoire droite !` : `🎉 Perfectly level! ${count} ${lv.rightName} balance the seesaw!`;
            setTimeout(() => {
              lIdx++;
              if (lIdx >= levels.length) {
                api.win(fr ? 'Super logique ! Tu as équilibré toutes les balançoires !' : 'Amazing logic! You balanced every single seesaw!');
              } else {
                render();
              }
            }, 950);
          } else {
            api.sfx.wrong();
            fb.className = 'feedback-bar try';
            fb.textContent = count * lv.unitWeight < lv.leftWeight
              ? (fr ? `C’est encore trop léger à droite ! Ajoute des ${lv.rightName} !` : `The right side is still too light! Add more ${lv.rightName}!`)
              : (fr ? `Oups, c’est trop lourd à droite ! Enlève des ${lv.rightName} !` : `Oops, the right side is too heavy! Take some ${lv.rightName} off!`);
          }
        });

        api.setHint(() => {
          fb.className = 'feedback-bar info';
          fb.textContent = (fr ? 'Indice : ' : 'Hint: ') + lv.clue;
        });

        controls.append(minusBtn, countTag, plusBtn);
        visual.append(svgWrap);
        api.root.append(banner, visual, controls, checkBtn, fb);
        drawScale();
      }

      render();
    }
  });

  // Puzzle 6: Odd-One-Out Detective
  register({
    num: 6,
    cat: 'logic',
    emoji: '🔎',
    title: 'Odd-One-Out Detective',
    titleFr: 'Détective de l’Intrus',
    skill: 'Categorization',
    skillFr: 'Catégories',
    desc: 'Three pictures belong together—spot the sneaky one that does NOT belong!',
    descFr: 'Trois images vont ensemble — repère l’intrus qui ne va pas avec les autres !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        {
          q: fr ? 'Lequel ne fait PAS partie des fruits ?' : 'Which ONE does NOT belong with the fruits?',
          items: [
            { emoji: '🍎', label: fr ? 'Pomme' : 'Apple', odd: false },
            { emoji: '🍌', label: fr ? 'Banane' : 'Banana', odd: false },
            { emoji: '🍓', label: fr ? 'Fraise' : 'Strawberry', odd: false },
            { emoji: '🥾', label: fr ? 'Botte' : 'Boot', odd: true }
          ],
          why: fr ? 'Bravo ! Pomme, banane et fraise sont des fruits — la botte se met aux pieds !' : 'Yes! Apple, banana, and strawberry are fruits to eat—you wear a boot!'
        },
        {
          q: fr ? 'Trois choses sont FROIDES ! Trouve l’intrus !' : 'Three of these are COLD! Find the odd one out!',
          items: [
            { emoji: '🧊', label: fr ? 'Glaçon' : 'Ice Cube', odd: false },
            { emoji: '⛄', label: fr ? 'Bonhomme de neige' : 'Snowman', odd: false },
            { emoji: '🔥', label: fr ? 'Feu de camp' : 'Campfire', odd: true },
            { emoji: '🍦', label: fr ? 'Glace' : 'Ice Cream', odd: false }
          ],
          why: fr ? 'Bien vu ! Le feu de camp est CHAUD alors que les autres sont froids !' : 'Smart! Campfire is HOT while all the others are cold!'
        },
        {
          q: fr ? 'Trois objets servent dans la salle de bain ! Trouve l’intrus !' : 'Three of these are for getting clean in the bathroom! Find the odd one out!',
          items: [
            { emoji: '🪥', label: fr ? 'Brosse à dents' : 'Toothbrush', odd: false },
            { emoji: '🧼', label: fr ? 'Savon' : 'Soap', odd: false },
            { emoji: '🍳', label: fr ? 'Poêle' : 'Frying Pan', odd: true },
            { emoji: '🛁', label: fr ? 'Baignoire' : 'Bathtub', odd: false }
          ],
          why: fr ? 'Super détective ! La poêle va dans la cuisine !' : 'Great detective eyes! A frying pan belongs in the kitchen!'
        },
        {
          q: fr ? 'Tous les quatre volent — lequel n’est PAS vivant ?' : 'All four can fly—but which ONE is NOT alive?',
          items: [
            { emoji: '🦋', label: fr ? 'Papillon' : 'Butterfly', odd: false },
            { emoji: '🐝', label: fr ? 'Abeille' : 'Bee', odd: false },
            { emoji: '🐦', label: fr ? 'Oiseau' : 'Bird', odd: false },
            { emoji: '✈️', label: fr ? 'Avion' : 'Airplane', odd: true }
          ],
          why: fr ? 'Génial ! Papillon, abeille et oiseau sont vivants — l’avion est une machine !' : 'Brilliant! Butterfly, bee, and bird are living creatures—an airplane is a machine!'
        }
      ];

      let rIdx = 0;

      function render() {
        const round = rounds[rIdx];
        api.setPrompt(round.q);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Affaire ${rIdx + 1} sur ${rounds.length}` : `Case ${rIdx + 1} of ${rounds.length}` }),
          api.el('div', { text: round.q })
        ]);
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur l’image qui est différente !' : 'Tap the one picture that is different!' });
        const row = api.el('div', { class: 'choice-row' });

        round.items.forEach((item) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:130px;min-height:110px;' }, [
            api.el('span', { class: 'emoji', text: item.emoji, style: 'font-size:2.6rem;' }),
            api.el('span', { class: 'label', text: item.label })
          ]);
          btn.addEventListener('click', () => {
            if (item.odd) {
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = round.why;
              api.speak(round.why);
              setTimeout(() => {
                rIdx++;
                if (rIdx >= rounds.length) {
                  api.win(fr ? 'Super détective ! Tu as trouvé les 4 intrus !' : 'Super Detective! You solved all 4 Odd-One-Out mysteries!');
                } else {
                  render();
                }
              }, 1400);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? `${item.label} va bien avec ses amis ! Cherche celui qui est différent.` : `${item.label} matches two of its friends! Look for the one that is different.`;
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
