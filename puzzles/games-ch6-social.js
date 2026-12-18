// Chapter 6: Social-Emotional Growth, Empathy & Teamwork (Puzzles 35–38) — Bilingual EN / FR
(() => {
  const { register } = window.PG;

  // Puzzle 35: Emotion Detective
  register({
    num: 35,
    cat: 'social',
    emoji: '💛',
    title: 'Emotion Detective',
    titleFr: 'Détective des Émotions',
    skill: 'Empathy & Feelings',
    skillFr: 'Empathie & Émotions',
    desc: 'Read each story moment, spot how the friend feels, and pick a kind way to help!',
    descFr: 'Lis chaque petite situation, devine ce que ressent l’ami et choisis comment l’aider !',
    mount(api) {
      const fr = api.isFr;
      const cases = [
        {
          emoji: '🧱🐶😟',
          story: fr
            ? 'Mia a passé toute la matinée à construire une grande tour en cubes. Son chiot a remué la queue et a tout fait tomber !'
            : 'Mia spent all morning building a giant block tower. Her puppy wagged his tail and knocked the whole tower down!',
          q1: fr ? 'Comment se sent Mia à ton avis ?' : 'How does Mia probably feel right now?',
          feelings: [
            { label: fr ? '😤 Frustrée' : '😤 Frustrated', ok: true },
            { label: fr ? '😴 Fatiguée' : '😴 Sleepy', ok: false },
            { label: fr ? '🥳 Fière' : '🥳 Proud', ok: false }
          ],
          q2: fr ? 'Que peut faire son ami Léo pour l’aider ?' : 'What could Mia’s friend Leo do to help?',
          actions: [
            { label: fr ? '🤝 Proposer de reconstruire la tour ensemble !' : '🤝 Offer to rebuild the tower together!', ok: true },
            { label: fr ? '😆 Rire des cubes tombés' : '😆 Laugh at the fallen blocks', ok: false }
          ]
        },
        {
          emoji: '🏊‍♀️😬',
          story: fr
            ? 'Sam est au bord de la piscine pour son tout premier cours de natation. Il serre fort sa serviette.'
            : 'Sam is standing at the edge of the swimming pool on his very first day of swim class. He holds his towel tight.',
          q1: fr ? 'Comment se sent Sam ?' : 'How does Sam probably feel?',
          feelings: [
            { label: fr ? '😬 Un peu inquiet' : '😬 Nervous', ok: true },
            { label: fr ? '😡 En colère' : '😡 Angry', ok: false },
            { label: fr ? '🥱 Ennuyé' : '🥱 Bored', ok: false }
          ],
          q2: fr ? 'Qu’est-ce qui aide Sam à se sentir courageux ?' : 'What helps Sam feel brave?',
          actions: [
            { label: fr ? '💛 Sourire et dire : « On s’assoit sur la première marche ensemble ? »' : '💛 Smile and say “Want to sit on the first step together?”', ok: true },
            { label: fr ? '🙈 Lui dire que la piscine fait peur' : '🙈 Tell him swimming is scary', ok: false }
          ]
        },
        {
          emoji: '🎨😊✨',
          story: fr
            ? 'Nora s’est entraînée tous les jours à faire ses lacets — et aujourd’hui elle a réussi les DEUX toute seule !'
            : 'Nora practiced tying her own sparkly sneakers every day—and today she tied BOTH bows all by herself!',
          q1: fr ? 'Comment se sent Nora ?' : 'How does Nora feel?',
          feelings: [
            { label: fr ? '🌟 Fière d’elle !' : '🌟 Proud!', ok: true },
            { label: fr ? '😢 Seule' : '😢 Lonely', ok: false },
            { label: fr ? '😨 Effrayée' : '😨 Scared', ok: false }
          ],
          q2: fr ? 'Comment son amie peut-elle fêter ça avec elle ?' : 'How can her friend celebrate with her?',
          actions: [
            { label: fr ? '🙌 Taper dans sa main et dire « Tu t’es super bien entraînée ! »' : '🙌 Give a high-five and say “You practiced so hard!”', ok: true },
            { label: fr ? '🙄 Ne pas regarder' : '🙄 Ignore her', ok: false }
          ]
        }
      ];
      let cIdx = 0;
      let step = 1;

      function render() {
        const c = cases[cIdx];
        const q = step === 1 ? c.q1 : c.q2;
        api.setPrompt(`${c.story} ${q}`);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Histoire ${cIdx + 1} sur ${cases.length} • Étape ${step}/2` : `Story ${cIdx + 1} of ${cases.length} • Part ${step} of 2` }),
          api.el('div', { text: c.story })
        ]);
        const scene = api.el('div', { class: 'visual-box' }, [
          api.el('div', { text: c.emoji, style: 'font-size:3.8rem;letter-spacing:6px;' }),
          api.el('div', { text: q, style: 'font-family:Fredoka,sans-serif;font-size:1.3rem;color:var(--purple-dark);text-align:center;' })
        ]);
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Appuie sur ta réponse ci-dessous !' : 'Tap your answer below!' });
        const row = api.el('div', { class: 'choice-row' });

        const list = step === 1 ? c.feelings : c.actions;
        list.forEach((opt) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:190px;max-width:340px;font-size:1.08rem;' }, [opt.label]);
          btn.addEventListener('click', () => {
            if (opt.ok) {
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = step === 1
                ? (fr ? '💛 Belle empathie ! Maintenant, comment aider ?' : '💛 Great empathy! Now how can we help?')
                : (fr ? '🌟 Quel geste gentil et attentionné !' : '🌟 What a kind, thoughtful friend!');
              setTimeout(() => {
                if (step === 1) { step = 2; render(); }
                else {
                  step = 1;
                  cIdx++;
                  if (cIdx >= cases.length) api.win(fr ? 'Grand cœur ! Tu es une vraie Détective des Émotions !' : 'Big heart, sharp eyes! You are a true Emotion Detective!');
                  else render();
                }
              }, 950);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? 'Mets-toi à sa place — que ressentirais-tu ?' : 'Imagine being in their shoes—how would YOU feel or want a friend to act?';
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        api.root.append(banner, scene, row, fb);
      }
      render();
    }
  });

  // Puzzle 36: Perspective-Window Puzzle ("What Can Bear See?")
  register({
    num: 36,
    cat: 'social',
    emoji: '🧸',
    title: 'What Can Bear See?',
    titleFr: 'Que Voit Petit Ours ?',
    skill: 'Perspective Taking',
    skillFr: 'Point de vue',
    desc: 'Look at where Little Bear is standing in the yard and picture the view from HIS eyes!',
    descFr: 'Regarde où se tient Petit Ours dans le jardin et imagine la vue depuis SES yeux !',
    mount(api) {
      const fr = api.isFr;
      const rounds = [
        {
          prompt: fr
            ? 'Petit Ours est à DROITE et regarde vers la GAUCHE vers la grande Maison. La petite Fleur est cachée DERRIÈRE la Maison ! Que voit Petit Ours ?'
            : 'Bear stands on the RIGHT looking LEFT toward the tall Barn. The tiny Flower is hidden BEHIND the Barn! What can Bear see?',
          mapSvg: `
            <rect width="340" height="120" rx="16" fill="#d9f7df"/>
            <text x="48" y="72" font-size="34">🌷</text>
            <rect x="135" y="25" width="70" height="70" rx="10" fill="#ff595e" stroke="#fff" stroke-width="3"/>
            <text x="170" y="70" text-anchor="middle" font-size="30">🏠</text>
            <text x="268" y="72" font-size="36">🧸</text>
            <text x="234" y="68" font-size="24">⬅️</text>
          `,
          opts: [
            { label: fr ? 'Seulement la Maison (🌷 est cachée derrière !)' : 'Only the Red Barn (🌷 is hidden behind it!)', emoji: '🏠', ok: true },
            { label: fr ? 'La Fleur DEVANT la Maison' : 'Flower in FRONT of the Barn', emoji: '🌷 🏠', ok: false },
            { label: fr ? 'Seulement une Mare' : 'Only a Pond', emoji: '🌊', ok: false }
          ]
        },
        {
          prompt: fr
            ? 'Maintenant Petit Ours est DEVANT ! De son côté, l’Arbre est à sa GAUCHE et le Canard est à sa DROITE. Quelle photo est la vue d’Ours ?'
            : 'Now Bear walks to the FRONT! From Bear’s side, the Tree is on his LEFT and the Pond is on his RIGHT. Which snapshot is Bear’s view?',
          mapSvg: `
            <rect width="340" height="130" rx="16" fill="#d9f7df"/>
            <text x="64" y="54" font-size="38">🌳</text>
            <text x="236" y="54" font-size="38">🦆</text>
            <text x="152" y="114" font-size="34">🧸</text>
            <text x="158" y="80" font-size="22">⬆️</text>
          `,
          opts: [
            { label: fr ? 'Arbre à gauche • Canard à droite' : 'Tree on Left • Pond on Right', emoji: '🌳   🦆', ok: true },
            { label: fr ? 'Canard à gauche • Arbre à droite' : 'Pond on Left • Tree on Right', emoji: '🦆   🌳', ok: false },
            { label: fr ? 'Seulement deux Arbres' : 'Only Two Trees', emoji: '🌳   🌳', ok: false }
          ]
        }
      ];
      let idx = 0;

      function render() {
        const r = rounds[idx];
        api.setPrompt(r.prompt);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Point de vue ${idx + 1} sur ${rounds.length}` : `Perspective ${idx + 1} of ${rounds.length}` }),
          api.el('div', { text: r.prompt })
        ]);
        const mapBox = api.el('div', { class: 'visual-box' }, [
          api.el('div', { text: fr ? '🗺️ Vue du dessus (Regarde la flèche devant 🧸 Ours !)' : '🗺️ Bird’s-Eye Map (Look at the arrow by 🧸 Bear!)', style: 'font-weight:800;color:var(--purple-dark);' }),
          api.el('div', { html: `<svg viewBox="0 0 340 130" width="340" height="130" class="svg-stage">${r.mapSvg}</svg>` })
        ]);
        const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Imagine que tu es debout exactement à la place d’Ours !' : 'Pretend you are standing right where Bear is standing!' });
        const row = api.el('div', { class: 'choice-row' });

        r.opts.forEach((o) => {
          const btn = api.el('button', { type: 'button', class: 'choice-btn', style: 'min-width:200px;min-height:104px;' }, [
            api.el('span', { class: 'emoji', text: o.emoji }),
            api.el('span', { class: 'label', text: o.label })
          ]);
          btn.addEventListener('click', () => {
            if (o.ok) {
              btn.classList.add('correct');
              api.sfx.step();
              fb.className = 'feedback-bar success';
              fb.textContent = fr ? '🎉 Exact ! Tu t’es mise dans les yeux de Petit Ours !' : '🎉 Spot on! You stepped right into Bear’s point of view!';
              setTimeout(() => {
                idx++;
                if (idx >= rounds.length) api.win(fr ? 'Bravo ! Tu sais imaginer le point de vue des autres !' : 'Awesome perspective-taking! You saw the world through Bear’s eyes!');
                else render();
              }, 1000);
            } else {
              btn.classList.add('wrong');
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? 'Suis la flèche devant Ours : qu’est-ce qui est devant, caché, à gauche ou à droite ?' : 'Follow the arrow in front of Bear—what is straight ahead, left, or hidden?';
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          });
          row.appendChild(btn);
        });

        api.root.append(banner, mapBox, row, fb);
      }
      render();
    }
  });

  // Puzzle 37: Pass-the-Tablet Co-op Builder (2-Player!)
  register({
    num: 37,
    cat: 'social',
    emoji: '🎂',
    title: 'Pass-the-Tablet Co-op Cake',
    titleFr: 'Gâteau en Équipe (2 Joueurs)',
    skill: '2-Player Teamwork',
    skillFr: 'Jeu à deux',
    desc: 'Play with a parent or friend! Player 1 peeks at the secret cake order and describes it aloud for Player 2 to build!',
    descFr: 'Joue avec un parent ou un ami ! Joueur 1 décrit la commande secrète à voix haute pour que Joueur 2 décore le gâteau !',
    mount(api) {
      const fr = api.isFr;
      const frostings = [
        { id: 'pink', label: fr ? '🍓 Glaçage Rose' : '🍓 Pink Frosting', color: '#ff8ec0' },
        { id: 'blue', label: fr ? '🫐 Glaçage Bleu' : '🫐 Blue Frosting', color: '#6ec5ff' },
        { id: 'gold', label: fr ? '🍋 Glaçage Soleil' : '🍋 Sunny Frosting', color: '#ffd95e' }
      ];
      const toppings = [
        { id: '🍓', label: fr ? 'Fraises' : 'Strawberries' },
        { id: '⭐', label: fr ? 'Étoiles sucrées' : 'Sugar Stars' },
        { id: '🍒', label: fr ? 'Cerises' : 'Cherries' }
      ];
      const counts = [2, 3, 4];

      const secret = {
        frosting: frostings[Math.floor(Math.random() * frostings.length)],
        topping: toppings[Math.floor(Math.random() * toppings.length)],
        count: counts[Math.floor(Math.random() * counts.length)]
      };
      let phase = 'peek';
      let build = { frosting: frostings[0], topping: toppings[0], count: 1 };

      function render() {
        api.root.innerHTML = '';
        if (phase === 'peek') {
          api.setPrompt(fr
            ? 'Joueur 1 : Regarde la commande secrète, décris-la à voix haute, puis cache-la et passe la tablette au Joueur 2 !'
            : 'Player 1: Peek at the secret birthday cake order, describe it out loud, then hide it and pass the tablet to Player 2!');
          const banner = api.el('div', { class: 'prompt-banner' }, [
            api.el('div', { class: 'round-pill', text: fr ? 'Étape 1/2 • Joueur 1 (Indices)' : 'Step 1 of 2 • Player 1 (Clue-Giver)' }),
            api.el('div', { text: fr ? 'Dis au Joueur 2 quel gâteau préparer, puis clique sur Cacher & Passer !' : 'Tell Player 2 out loud what cake to bake—then tap Hide & Pass!' })
          ]);
          const card = api.el('div', { class: 'visual-box', style: `background:${secret.frosting.color}28;border-color:${secret.frosting.color};` }, [
            api.el('div', { text: fr ? '🤫 COMMANDE SECRÈTE' : '🤫 SECRET CAKE ORDER', style: 'font-family:Fredoka,sans-serif;font-weight:700;color:var(--purple-dark);' }),
            api.el('div', { text: `1) ${secret.frosting.label}`, style: 'font-size:1.35rem;font-weight:800;' }),
            api.el('div', { text: `2) ${secret.count} ${secret.topping.id} ${secret.topping.label}`, style: 'font-size:1.35rem;font-weight:800;' })
          ]);
          const passBtn = api.el('button', { type: 'button', class: 'primary-btn purple', text: fr ? '🙈 Cacher et passer au Joueur 2 !' : '🙈 Hide Order & Pass to Player 2!' });
          passBtn.addEventListener('click', () => { phase = 'build'; api.sfx.pop(); render(); });
          api.root.append(banner, card, passBtn);
        } else {
          api.setPrompt(fr ? 'Joueur 2 : Écoute les indices du Joueur 1 et décore le bon gâteau !' : 'Player 2: Listen to Player 1’s clues and decorate the matching birthday cake!');
          const banner = api.el('div', { class: 'prompt-banner' }, [
            api.el('div', { class: 'round-pill', text: fr ? 'Étape 2/2 • Joueur 2 (Pâtissier)' : 'Step 2 of 2 • Player 2 (Baker)' }),
            api.el('div', { text: fr ? 'Pose des questions au Joueur 1 si tu as besoin d’un rappel, puis prépare le gâteau !' : 'Ask Player 1 questions if you need a reminder, then bake the cake!' })
          ]);
          const cakeBox = api.el('div', { class: 'visual-box' });
          const cake = api.el('div', {
            style: `width:230px;height:115px;border-radius:24px 24px 12px 12px;background:${build.frosting.color};border:5px solid #fff;box-shadow:0 10px 20px rgba(0,0,0,0.1);display:flex;align-items:center;justify-content:center;font-size:2.1rem;letter-spacing:8px;`
          }, [build.topping.id.repeat(build.count)]);
          cakeBox.append(cake, api.el('div', { text: `${build.frosting.label} • ${build.count} ${build.topping.label}`, style: 'font-weight:800;color:var(--ink-soft);' }));

          const fb = api.el('div', { class: 'feedback-bar info', text: fr ? 'Choisis le glaçage, la garniture et le nombre !' : 'Pick frosting, topping, and how many!' });

          const row1 = api.el('div', { class: 'choice-row' });
          frostings.forEach((f) => {
            const btn = api.el('button', { type: 'button', class: 'choice-btn' + (build.frosting.id === f.id ? ' selected' : ''), style: 'min-height:52px;font-size:0.98rem;' }, [f.label]);
            btn.addEventListener('click', () => { build.frosting = f; api.sfx.click(); render(); });
            row1.appendChild(btn);
          });

          const row2 = api.el('div', { class: 'choice-row' });
          toppings.forEach((t) => {
            const btn = api.el('button', { type: 'button', class: 'choice-btn' + (build.topping.id === t.id ? ' selected' : ''), style: 'min-height:52px;font-size:0.98rem;' }, [`${t.id} ${t.label}`]);
            btn.addEventListener('click', () => { build.topping = t; api.sfx.click(); render(); });
            row2.appendChild(btn);
          });

          const row3 = api.el('div', { class: 'choice-row' });
          [1, 2, 3, 4].forEach((n) => {
            const btn = api.el('button', { type: 'button', class: 'choice-btn' + (build.count === n ? ' selected' : ''), style: 'min-width:66px;min-height:52px;' }, [String(n)]);
            btn.addEventListener('click', () => { build.count = n; api.sfx.click(); render(); });
            row3.appendChild(btn);
          });

          const checkBtn = api.el('button', { type: 'button', class: 'primary-btn mint', text: fr ? '🎂 Vérifier ensemble !' : '🎂 Check Together!' });
          const peekAgain = api.el('button', { type: 'button', class: 'icon-btn', text: fr ? '👀 Joueur 1 revoit la commande' : '👀 Player 1 Peek Again' });
          peekAgain.addEventListener('click', () => { phase = 'peek'; render(); });
          checkBtn.addEventListener('click', () => {
            if (build.frosting.id === secret.frosting.id && build.topping.id === secret.topping.id && build.count === secret.count) {
              api.win(fr ? 'Bravo l’équipe de rêve ! Grâce à votre communication, le gâteau est parfait !' : 'High five, Dream Team! Your spoken clues and teamwork baked the exact birthday cake!');
            } else {
              api.sfx.wrong();
              fb.className = 'feedback-bar try';
              fb.textContent = fr ? 'Presque ! Demande au Joueur 1 de vérifier la couleur, la garniture et le nombre !' : 'Almost! Ask Player 1 to double-check the frosting color, topping, and number!';
            }
          });

          api.root.append(banner, cakeBox, row1, row2, row3, api.el('div', { class: 'choice-row' }, [checkBtn, peekAgain]), fb);
        }
      }
      render();
    }
  });

  // Puzzle 38: Kind-Choice Storybook Crossroads
  register({
    num: 38,
    cat: 'social',
    emoji: '🤝',
    title: 'Kind-Choice Crossroads',
    titleFr: 'Le Carrefour de la Gentillesse',
    skill: 'Kindness & Fairness',
    skillFr: 'Entraide & Justice',
    desc: 'Choose how to handle everyday sibling and playground moments—with a Time-Machine Rewind!',
    descFr: 'Choisis comment réagir avec ta petite sœur ou au parc — avec une Machine à Remonter le Temps !',
    mount(api) {
      const fr = api.isFr;
      const scenes = [
        {
          emoji: '🐰👶🛝',
          text: fr
            ? 'Ta petite sœur bébé laisse tomber son doudou lapin blanc juste au moment où tu cours vers le toboggan. Elle commence à pleurnicher.'
            : 'Your baby sister drops her white plush bunny right as you are running to the slide. She starts to sniffle.',
          good: {
            btn: fr ? '🐰 Faire sauter le lapin dans ses bras en rigolant, puis glisser !' : '🐰 Hop the bunny back into her lap with a giggle, then slide!',
            out: fr ? '👶✨ Bébé applaudit et éclate de rire ! Tu es super fière ET tu fonces sur le toboggan !' : '👶✨ Baby sister claps and laughs! You feel proud AND zoom down the slide!'
          },
          grumpy: {
            btn: fr ? '🏃 Continuer à courir en laissant le doudou par terre.' : '🏃 Keep running and leave the bunny on the grass.',
            out: fr ? '😢 Bébé pleure plus fort et personne ne s’amuse. On remonte le temps ?' : '😢 Baby sister cries louder and nobody has fun. Want to use the Time-Machine Rewind?'
          }
        },
        {
          emoji: '👧👦🎠',
          text: fr
            ? 'Toi et ton ami arrivez en même temps devant la dernière balançoire libre du parc !'
            : 'You and your friend both reach the last empty playground swing at the exact same moment!',
          good: {
            btn: fr ? '⏱️ Dire : « On fait chacun son tour — 20 poussées pour toi, puis 20 pour moi ! »' : '⏱️ Say “Let’s take turns—20 pushes for you, then 20 for me!”',
            out: fr ? '🤝 Vous comptez jusqu’à 20 ensemble et vous vous amusez comme des fous !' : '🤝 Both friends cheer, count to 20 together, and get giant turns!'
          },
          grumpy: {
            btn: fr ? '😤 Attraper les chaînes en criant « C’est à moi ! »' : '😤 Grab the swing chains and shout “Mine!”',
            out: fr ? '😕 Ton ami s’en va tout triste. On remonte le temps pour essayer une idée juste ?' : '😕 Your friend walks away looking sad. Want to rewind and try a fair idea?'
          }
        }
      ];
      let idx = 0;
      let triedGrumpy = false;

      function render() {
        const s = scenes[idx];
        api.setPrompt(s.text);
        api.root.innerHTML = '';

        const banner = api.el('div', { class: 'prompt-banner' }, [
          api.el('div', { class: 'round-pill', text: fr ? `Choix ${idx + 1} sur ${scenes.length}` : `Crossroads ${idx + 1} of ${scenes.length}` }),
          api.el('div', { text: s.text })
        ]);
        const box = api.el('div', { class: 'visual-box' }, [
          api.el('div', { text: s.emoji, style: 'font-size:3.8rem;letter-spacing:8px;' })
        ]);
        const fb = api.el('div', {
          class: 'feedback-bar ' + (triedGrumpy ? 'try' : 'info'),
          text: triedGrumpy ? s.grumpy.out : (fr ? 'Quel choix rend tout le monde heureux ?' : 'Which choice makes everyone feel safe and happy?')
        });

        const row = api.el('div', { class: 'choice-row' });
        const gBtn = api.el('button', { type: 'button', class: 'choice-btn', style: 'max-width:340px;font-size:1.05rem;' }, [s.good.btn]);
        const bBtn = api.el('button', { type: 'button', class: 'choice-btn', style: 'max-width:340px;font-size:1.05rem;' }, [s.grumpy.btn]);

        gBtn.addEventListener('click', () => {
          gBtn.classList.add('correct');
          api.sfx.step();
          fb.className = 'feedback-bar success';
          fb.textContent = s.good.out;
          api.speak(s.good.out);
          setTimeout(() => {
            triedGrumpy = false;
            idx++;
            if (idx >= scenes.length) api.win(fr ? 'Championne de la gentillesse ! Tes choix ont fait sourire tout le monde !' : 'Kindness Champion! Your thoughtful choices made everyone smile!');
            else render();
          }, 1500);
        });

        bBtn.addEventListener('click', () => { triedGrumpy = true; api.sfx.wrong(); render(); });

        if (triedGrumpy) {
          const rewind = api.el('button', { type: 'button', class: 'primary-btn purple', text: fr ? '⏪ Machine à Remonter le Temps !' : '⏪ Time-Machine Rewind!' });
          rewind.addEventListener('click', () => { triedGrumpy = false; api.sfx.boing(); render(); });
          api.root.append(banner, box, fb, rewind);
        } else {
          row.append(gBtn, bBtn);
          api.root.append(banner, box, row, fb);
        }
      }
      render();
    }
  });
})();
