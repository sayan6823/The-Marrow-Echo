window.MindReader = window.MindReader || {};

(() => {
  const { WorldData, StoryData, Renderer, Audio } = window.MindReader;

  const canvas = document.getElementById('world-canvas');
  const ctx = canvas.getContext('2d');

  const els = {
    hudTop: document.getElementById('hud-top'),
    hudBottom: document.getElementById('hud-bottom'),
    portraitCanvas: document.getElementById('portrait-canvas'),
    psycheTierBadge: document.getElementById('psyche-tier-badge'),
    sanityFill: document.getElementById('sanity-fill'),
    sanityValue: document.getElementById('sanity-value'),
    inheritedPills: document.getElementById('inherited-pills'),
    districtName: document.getElementById('district-name'),
    districtSub: document.getElementById('district-sub'),
    clueCountBadge: document.getElementById('clue-count-badge'),
    traitCountBadge: document.getElementById('trait-count-badge'),
    objectiveText: document.getElementById('objective-text'),
    toastContainer: document.getElementById('toast-container'),
    whisperLayer: document.getElementById('whisper-layer'),

    titleScreen: document.getElementById('title-screen'),
    btnStartGame: document.getElementById('btn-start-game'),

    storyModal: document.getElementById('story-modal'),
    storyKicker: document.getElementById('story-kicker'),
    storyTitle: document.getElementById('story-title'),
    storyBody: document.getElementById('story-body'),
    storyChoices: document.getElementById('story-choices'),

    dialoguePanel: document.getElementById('dialogue-panel'),
    npcPortraitCanvas: document.getElementById('npc-portrait-canvas'),
    npcRoleTag: document.getElementById('npc-role-tag'),
    npcTraitHint: document.getElementById('npc-trait-hint'),
    dialogueSpeaker: document.getElementById('dialogue-speaker'),
    dialogueSubtitle: document.getElementById('dialogue-subtitle'),
    dialogueInnerVoice: document.getElementById('dialogue-inner-voice'),
    dialogueText: document.getElementById('dialogue-text'),
    dialogueOptions: document.getElementById('dialogue-options'),
    btnCloseDialogue: document.getElementById('btn-close-dialogue'),

    mindscapeModal: document.getElementById('mindscape-modal'),
    mindscapeTarget: document.getElementById('mindscape-target'),
    mindscapeFragments: document.getElementById('mindscape-fragments'),
    mindscapeConsequence: document.getElementById('mindscape-consequence'),
    btnExitMindscape: document.getElementById('btn-exit-mindscape'),

    casebookModal: document.getElementById('casebook-modal'),
    casebookContent: document.getElementById('casebook-content'),
    btnCasebook: document.getElementById('btn-casebook'),
    btnCloseCasebook: document.getElementById('btn-close-casebook'),

    psycheModal: document.getElementById('psyche-modal'),
    psycheModalContent: document.getElementById('psyche-modal-content'),
    btnPsyche: document.getElementById('btn-psyche'),
    btnClosePsyche: document.getElementById('btn-close-psyche'),

    accuseModal: document.getElementById('accuse-modal'),
    accuseReadiness: document.getElementById('accuse-readiness'),
    accuseSuspects: document.getElementById('accuse-suspects'),
    accuseMotiveWrap: document.getElementById('accuse-motive-wrap'),
    accuseMotives: document.getElementById('accuse-motives'),
    btnAccuse: document.getElementById('btn-accuse'),
    btnCloseAccuse: document.getElementById('btn-close-accuse'),
    btnConfirmAccuse: document.getElementById('btn-confirm-accuse'),

    endingScreen: document.getElementById('ending-screen'),
    endingBadge: document.getElementById('ending-badge'),
    endingTitle: document.getElementById('ending-title'),
    endingBody: document.getElementById('ending-body'),
    endingStats: document.getElementById('ending-stats'),
    btnRestartGame: document.getElementById('btn-restart-game'),

    btnAudio: document.getElementById('btn-audio')
  };

  let state = null;
  const keys = {};
  let lastFrame = performance.now();
  let lastWhisperAt = 0;
  let lastHeartbeatAt = 0;

  function createInitialState() {
    return {
      started: false,
      ended: false,
      sanity: 100,
      hasDiscoveredPower: false,
      player: {
        x: WorldData.spawn.x,
        y: WorldData.spawn.y,
        speed: 205,
        radius: 13,
        moving: false,
        facing: 1
      },
      moveTarget: null,
      pendingInteractTarget: null,
      nearestInteractable: null,
      clues: [],
      traits: [],
      mindReadIds: [],
      talkedIds: [],
      activeDialogue: null, // { npc, nodeId }
      activeTab: 'clues',
      accuseSelection: { suspectId: null, motiveId: null }
    };
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function showToast(msg, kind = 'normal') {
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = msg;
    els.toastContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 4200);
  }

  function spawnWhisper(text) {
    const el = document.createElement('div');
    el.className = 'phantom-whisper';
    el.textContent = text;
    el.style.left = `${12 + Math.random() * 68}%`;
    el.style.top = `${18 + Math.random() * 62}%`;
    els.whisperLayer.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  }

  function getPsycheTier(sanity) {
    if (sanity >= 75) return { label: 'LUCID', cls: '', bodyCls: 'state-lucid' };
    if (sanity >= 50) return { label: 'FRAYED MIRROR', cls: 'frayed', bodyCls: 'state-frayed' };
    if (sanity >= 25) return { label: 'FRACTURED VESSEL', cls: 'fractured', bodyCls: 'state-fractured' };
    return { label: 'HOLLOW AMALGAM', cls: 'amalgam', bodyCls: 'state-amalgam' };
  }

  function getCompositeIdentity() {
    const count = state.traits.length;
    if (count === 0) return 'Arthur Mercer — Uncorrupted Inquiry Agent';
    if (count === 1) return `Tainted Investigator (${StoryData.traits[state.traits[0]].name})`;
    if (count === 2) return 'Split Vessel — Voices Bleeding Through';
    if (count === 3) return 'The Chameleon of Whitechapel';
    if (count === 4) return 'The Shattered Choir';
    return 'The Hollow Amalgam — Barely Arthur Anymore';
  }

  function updateObjective() {
    if (!state.clues.includes('clue_broken_watch')) {
      els.objectiveText.textContent = "Inspect Thomas Finch's body beneath the Blackfriar's gaslamp.";
    } else if (!state.clues.includes('clue_hush_silver')) {
      els.objectiveText.textContent = 'Question or read Barnaby Cole (Lamplighter) near Blackfriar’s Spire.';
    } else if (state.clues.length < 5) {
      els.objectiveText.textContent = "Investigate Velvet Alley, St. Jude's Charnel, and Thames Dockside for clues.";
    } else if (!state.clues.includes('clue_foundry_blueprint') || !state.clues.includes('clue_asylum_roster')) {
      els.objectiveText.textContent = 'Uncover the 1889 St. Jude’s Asylum connection and the Brass Foundry blueprint.';
    } else {
      els.objectiveText.textContent = 'Enough proof gathered! Press [X] to Name The Horologist and confront the killer.';
    }
  }

  function updateHud() {
    const tier = getPsycheTier(state.sanity);
    document.body.className = tier.bodyCls;

    els.psycheTierBadge.textContent = tier.label;
    els.psycheTierBadge.className = `tier-badge ${tier.cls}`;

    els.sanityFill.style.width = `${state.sanity}%`;
    els.sanityValue.textContent = `${state.sanity}%`;

    if (state.sanity >= 75) {
      els.sanityFill.style.background = 'linear-gradient(90deg, #52b788, #8bd3af)';
    } else if (state.sanity >= 50) {
      els.sanityFill.style.background = 'linear-gradient(90deg, #d4a45a, #f0b35e)';
    } else if (state.sanity >= 25) {
      els.sanityFill.style.background = 'linear-gradient(90deg, #9d5be3, #cf7af7)';
    } else {
      els.sanityFill.style.background = 'linear-gradient(90deg, #9e1b2c, #e34b5c)';
    }

    els.clueCountBadge.textContent = String(state.clues.length);
    els.traitCountBadge.textContent = String(state.traits.length);

    if (state.traits.length === 0) {
      els.inheritedPills.innerHTML = '<span class="pill-empty">Mind untouched</span>';
    } else {
      els.inheritedPills.innerHTML = state.traits
        .map((tid) => {
          const t = StoryData.traits[tid];
          return `<span class="trait-pill" style="border-color:${t.color};color:${t.color}">${t.name}</span>`;
        })
        .join('');
    }

    Renderer.drawDetectivePortrait(els.portraitCanvas, state.sanity, state.traits);

    // Current district
    const dist = WorldData.districts.find(
      (d) =>
        state.player.x >= d.x &&
        state.player.x <= d.x + d.w &&
        state.player.y >= d.y &&
        state.player.y <= d.y + d.h
    ) || WorldData.districts[0];
    els.districtName.textContent = dist.name;
    els.districtSub.textContent = dist.sub;

    updateObjective();
  }

  function addClue(clueId) {
    if (!clueId || state.clues.includes(clueId)) return;
    state.clues.push(clueId);
    const clue = StoryData.clues[clueId];
    Audio.playClueFound();
    showToast(`Clue Recorded: ${clue.title}`);
    updateHud();
  }

  function collidesAt(nx, ny, radius) {
    if (nx < radius + 24 || nx > WorldData.width - radius - 24) return true;
    if (ny < radius + 24 || ny > WorldData.height - radius - 24) return true;

    for (const b of WorldData.buildings) {
      if (
        nx + radius > b.x &&
        nx - radius < b.x + b.w &&
        ny + radius > b.y &&
        ny - radius < b.y + b.h
      ) {
        return true;
      }
    }
    for (const w of WorldData.waterZones) {
      if (
        nx + radius > w.x &&
        nx - radius < w.x + w.w &&
        ny + radius > w.y &&
        ny - radius < w.y + w.h
      ) {
        return true;
      }
    }
    return false;
  }

  function findNearestInteractable() {
    let best = null;
    let bestDist = 78;

    for (const npc of StoryData.npcs) {
      const d = Math.hypot(npc.x - state.player.x, npc.y - state.player.y);
      if (d < bestDist) {
        bestDist = d;
        best = { type: 'npc', data: npc, x: npc.x, y: npc.y, promptLabel: `Speak: ${npc.name}` };
      }
    }

    for (const hs of WorldData.hotspots) {
      const d = Math.hypot(hs.x - state.player.x, hs.y - state.player.y);
      if (d < bestDist) {
        bestDist = d;
        best = {
          type: 'hotspot',
          data: hs,
          x: hs.x,
          y: hs.y,
          promptLabel: state.clues.includes(hs.clueId) ? `Re-examine: ${hs.label}` : `Inspect: ${hs.label}`
        };
      }
    }

    state.nearestInteractable = best;
  }

  function isModalOpen() {
    return (
      !els.storyModal.classList.contains('hidden') ||
      !els.mindscapeModal.classList.contains('hidden') ||
      !els.casebookModal.classList.contains('hidden') ||
      !els.psycheModal.classList.contains('hidden') ||
      !els.accuseModal.classList.contains('hidden') ||
      !els.endingScreen.classList.contains('hidden') ||
      !els.titleScreen.classList.contains('hidden')
    );
  }

  function handleInteract(target) {
    if (!target || isModalOpen() || state.activeDialogue) return;

    if (target.type === 'hotspot') {
      const hs = target.data;
      const clue = StoryData.clues[hs.clueId];
      const already = state.clues.includes(hs.clueId);

      if (!already) {
        addClue(hs.clueId);
      }

      if (hs.id === 'crime_scene_1' && !state.hasDiscoveredPower && !already) {
        showStoryModal({
          kicker: 'CRIME SCENE I · PSYCHIC SENSITIVITY',
          title: 'A Metallic Hum in the Rain',
          paragraphs: [
            `You kneel beside Thomas Finch's cold body. The silver pocket watch is crushed to 11:42, and the heavy brass tuning fork beside his neck still seems to vibrate faintly against your fingertips.`,
            `Suddenly, a razor-thin crack of static splits behind your eyes. For a breathless second, you feel an unnatural echo—like thoughts brushing the outside of a locked door.`,
            `Look toward Barnaby Cole, the trembling lamplighter nearby. You can interrogate him the old-fashioned way—or test this strange fracture in your skull and read his mind.`
          ],
          cta: 'RETURN TO THE STREET'
        });
      } else {
        showStoryModal({
          kicker: clue.tag,
          title: clue.title,
          paragraphs: [clue.summary],
          cta: 'CLOSE INSPECTION'
        });
      }
      return;
    }

    if (target.type === 'npc') {
      openDialogue(target.data);
    }
  }

  function showStoryModal({ kicker, title, paragraphs, cta, onContinue }) {
    els.storyKicker.textContent = kicker;
    els.storyTitle.textContent = title;
    els.storyBody.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join('');
    els.storyChoices.innerHTML = '';

    const btn = document.createElement('button');
    btn.className = 'primary-cta';
    btn.textContent = cta || 'CONTINUE';
    btn.onclick = () => {
      Audio.playUiClick();
      els.storyModal.classList.add('hidden');
      if (onContinue) onContinue();
    };
    els.storyChoices.appendChild(btn);
    els.storyModal.classList.remove('hidden');
  }

  function openDialogue(npc, nodeId = npc.startNode) {
    if (!state.talkedIds.includes(npc.id)) {
      state.talkedIds.push(npc.id);
    }
    state.activeDialogue = { npc, nodeId };
    state.moveTarget = null;
    renderDialogue();
    els.dialoguePanel.classList.remove('hidden');
  }

  function closeDialogue() {
    state.activeDialogue = null;
    els.dialoguePanel.classList.add('hidden');
  }

  function renderDialogue() {
    const { npc, nodeId } = state.activeDialogue;
    const node = npc.nodes[nodeId];
    const wasRead = state.mindReadIds.includes(npc.id);

    if (node.giveClue) {
      addClue(node.giveClue);
    }

    Renderer.drawNpcPortrait(els.npcPortraitCanvas, npc, wasRead);
    els.npcRoleTag.textContent = npc.role;
    els.dialogueSpeaker.textContent = npc.name;
    els.dialogueSubtitle.textContent = npc.subtitle;

    const trait = StoryData.traits[npc.traitId];
    els.npcTraitHint.textContent = wasRead
      ? `Absorbed: ${trait.name}`
      : `Dominant Aura: Unknown`;

    // If Arthur has inherited traits, show an intrusive Inner Voice!
    if (state.traits.length > 0) {
      const latestTrait = StoryData.traits[state.traits[state.traits.length - 1]];
      els.dialogueInnerVoice.textContent = `[${latestTrait.name.toUpperCase()} WHISPERS]: "${latestTrait.innerVoice}"`;
      els.dialogueInnerVoice.classList.remove('hidden');
    } else {
      els.dialogueInnerVoice.classList.add('hidden');
    }

    els.dialogueText.textContent = node.text;
    els.dialogueOptions.innerHTML = '';

    // Render node options
    node.options.forEach((opt) => {
      if (opt.isMindRead && wasRead) {
        return; // Already read this person's mind
      }
      if (opt.requiresClue && !state.clues.includes(opt.requiresClue)) {
        const lockedBtn = document.createElement('button');
        lockedBtn.className = 'dlg-opt locked';
        lockedBtn.disabled = true;
        lockedBtn.innerHTML = `<span>${opt.label}</span><span class="opt-tag">MISSING EVIDENCE</span>`;
        els.dialogueOptions.appendChild(lockedBtn);
        return;
      }

      const btn = document.createElement('button');
      btn.className = `dlg-opt ${opt.isMindRead ? 'mind-read' : ''}`;

      // Visual corruption of normal dialogue label when sanity is low
      let labelText = opt.label;
      if (!opt.isMindRead && state.traits.includes('predatory_wrath') && opt.next && !opt.close && Math.random() < 0.45) {
        btn.classList.add('trait-warped');
        labelText = `[WRATH] ${opt.label} (You clench your fists harder than intended.)`;
      }

      btn.innerHTML = `<span>${labelText}</span><span class="opt-tag">${opt.tag}</span>`;
      btn.onclick = () => {
        Audio.playUiClick();
        if (opt.isMindRead) {
          triggerMindDive(npc);
        } else if (opt.close) {
          closeDialogue();
        } else if (opt.next) {
          state.activeDialogue.nodeId = opt.next;
          renderDialogue();
        }
      };
      els.dialogueOptions.appendChild(btn);
    });

    // Dynamic Trait-Inherited Bonus Intrusive Prompt (shows Arthur changing into them!)
    if (state.traits.length > 0 && nodeId === 'root' && !wasRead) {
      const domTrait = StoryData.traits[state.traits[state.traits.length - 1]];
      const traitBtn = document.createElement('button');
      traitBtn.className = 'dlg-opt trait-warped';
      traitBtn.innerHTML = `<span>[${domTrait.name.toUpperCase()}] Intimidate with your fractured gaze: "Stop lying. I can hear your pulse jump."</span><span class="opt-tag">INHERITED TRAIT</span>`;
      traitBtn.onclick = () => {
        Audio.playUiClick();
        els.dialogueText.textContent = `${npc.name} flinches backward at the cold, unnatural stillness in your eyes. "Gods above, Mercer... you sound half-mad yourself!" They clam up tighter—your borrowed darkness rattles witnesses, yet reveals no clean facts without evidence or a true Mind Dive.`;
        traitBtn.disabled = true;
      };
      els.dialogueOptions.appendChild(traitBtn);
    }
  }

  function triggerMindDive(npc) {
    closeDialogue();
    Audio.playMindDive();

    const firstTime = !state.hasDiscoveredPower;
    state.hasDiscoveredPower = true;

    if (!state.mindReadIds.includes(npc.id)) {
      state.mindReadIds.push(npc.id);
    }

    const trait = StoryData.traits[npc.traitId];
    if (!state.traits.includes(npc.traitId)) {
      state.traits.push(npc.traitId);
    }

    state.sanity = Math.max(0, state.sanity - npc.sanityCost);

    if (npc.mindGainClue) {
      addClue(npc.mindGainClue);
    }

    updateHud();

    // Check Ego Collapse (0% Sanity)
    if (state.sanity <= 0) {
      triggerEnding('ego_collapse');
      return;
    }

    els.mindscapeTarget.textContent = firstTime
      ? `THE AWAKENING — INSIDE ${npc.name.toUpperCase()}'S MIND`
      : `PSYCHIC INTRUSION — ${npc.name.toUpperCase()}`;

    const shardsHtml = npc.mindFragments
      .map((frag) => `<div class="memory-shard">${frag}</div>`)
      .join('');

    const awakeningBanner = firstTime
      ? `<div class="memory-shard" style="border-left-color:#f0b35e;color:#ffebc2;">
          <strong>POWER DISCOVERED — AND ITS CURSE:</strong> As your fingers brush the air near ${npc.name}, a jagged tunnel opens straight into their unspoken thoughts. You hear every hidden fear—yet as you pull back, a shard of their psyche hooks into your ribs. You aren't merely reading minds. <em>You are inheriting them.</em>
        </div>`
      : '';

    els.mindscapeFragments.innerHTML = awakeningBanner + shardsHtml;
    els.mindscapeConsequence.innerHTML = `
      <strong>SANITY LOST:</strong> -${npc.sanityCost}% (Remaining: <strong>${state.sanity}%</strong>)<br/>
      <strong>TRAIT INHERITED:</strong> <span style="color:${trait.color}">${trait.name}</span> — ${trait.shortDesc}<br/>
      <em>${trait.effectDesc}</em>
    `;

    els.mindscapeModal.classList.remove('hidden');
  }

  els.btnExitMindscape.onclick = () => {
    Audio.playUiClick();
    els.mindscapeModal.classList.add('hidden');
    const latest = StoryData.traits[state.traits[state.traits.length - 1]];
    showToast(`Trait Inherited: ${latest.name} (-${latest.sanityCost}% Sanity)`, 'psychic');
  };

  // Casebook Modal
  function openCasebook(tab = state.activeTab) {
    state.activeTab = tab;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });

    if (tab === 'clues') {
      if (state.clues.length === 0) {
        els.casebookContent.innerHTML = `<p style="color:var(--text-muted);padding:12px;">No physical clues logged yet. Inspect crime scenes and glowing items on Old London's streets.</p>`;
      } else {
        els.casebookContent.innerHTML = `<div class="clue-grid">${state.clues
          .map((cid) => {
            const c = StoryData.clues[cid];
            return `
              <div class="clue-card">
                <span class="clue-tag">${c.tag}</span>
                <h4>${c.title}</h4>
                <p style="margin-bottom:8px;color:var(--accent-brass);font-size:11px;">Source: ${c.source}</p>
                <p>${c.summary}</p>
              </div>`;
          })
          .join('')}</div>`;
      }
    } else if (tab === 'suspects') {
      els.casebookContent.innerHTML = `<div class="clue-grid">${StoryData.npcs
        .map((n) => {
          const read = state.mindReadIds.includes(n.id);
          const talked = state.talkedIds.includes(n.id);
          return `
            <div class="clue-card">
              <span class="clue-tag">${n.role}</span>
              <h4>${n.name}</h4>
              <p style="margin-bottom:6px;">${n.subtitle}</p>
              <p style="font-size:12px;color:${read ? '#d6a4ff' : talked ? '#8bd3af' : '#98938a'};">
                Status: ${read ? 'Mind Read (Trait Absorbed)' : talked ? 'Interrogated' : 'Not yet questioned'}
              </p>
            </div>`;
        })
        .join('')}</div>`;
    } else if (tab === 'map') {
      els.casebookContent.innerHTML = `
        <div class="clue-card" style="text-align:center;">
          <span class="clue-tag">OLD LONDON DISTRICT SURVEY · YOU ARE THE GOLD BEACON</span>
          <canvas id="minimap-canvas" width="760" height="440" style="width:100%;max-width:760px;border-radius:6px;border:1px solid rgba(212,164,90,0.35);background:#090c13;"></canvas>
          <p style="margin-top:8px;font-size:12px;color:var(--text-muted);">
            <span style="color:#f0b35e;">● You (Arthur)</span> &nbsp;·&nbsp;
            <span style="color:#8ab4d8;">● Suspect / Witness</span> &nbsp;·&nbsp;
            <span style="color:#e85d68;">● Uninspected Crime Scene / Clue</span>
          </p>
        </div>`;
      const mCanvas = document.getElementById('minimap-canvas');
      if (mCanvas) {
        const mCtx = mCanvas.getContext('2d');
        const sx = mCanvas.width / WorldData.width;
        const sy = mCanvas.height / WorldData.height;

        // District quadrants
        WorldData.districts.forEach((d) => {
          mCtx.strokeStyle = 'rgba(212, 164, 90, 0.25)';
          mCtx.strokeRect(d.x * sx, d.y * sy, d.w * sx, d.h * sy);
          mCtx.fillStyle = 'rgba(212, 164, 90, 0.45)';
          mCtx.font = 'bold 10px Consolas, monospace';
          mCtx.fillText(d.name, d.x * sx + 10, d.y * sy + 18);
        });

        // Roads
        mCtx.fillStyle = '#1b202e';
        WorldData.roads.forEach((r) => mCtx.fillRect(r.x * sx, r.y * sy, r.w * sx, r.h * sy));

        // Buildings
        mCtx.fillStyle = '#2d2932';
        WorldData.buildings.forEach((b) => mCtx.fillRect(b.x * sx, b.y * sy, b.w * sx, b.h * sy));

        // Hotspots
        WorldData.hotspots.forEach((h) => {
          const done = state.clues.includes(h.clueId);
          mCtx.fillStyle = done ? '#5f6875' : '#e85d68';
          mCtx.beginPath();
          mCtx.arc(h.x * sx, h.y * sy, 4.5, 0, Math.PI * 2);
          mCtx.fill();
        });

        // NPCs
        StoryData.npcs.forEach((n) => {
          mCtx.fillStyle = '#8ab4d8';
          mCtx.beginPath();
          mCtx.arc(n.x * sx, n.y * sy, 5, 0, Math.PI * 2);
          mCtx.fill();
          mCtx.fillStyle = '#d7cfc2';
          mCtx.font = '10px Segoe UI, sans-serif';
          mCtx.fillText(n.name.split(' ')[0], n.x * sx + 7, n.y * sy + 3);
        });

        // Player
        mCtx.fillStyle = '#f0b35e';
        mCtx.beginPath();
        mCtx.arc(state.player.x * sx, state.player.y * sy, 6.5, 0, Math.PI * 2);
        mCtx.fill();
        mCtx.strokeStyle = '#fff8eb';
        mCtx.lineWidth = 1.5;
        mCtx.stroke();
      }
    } else {
      els.casebookContent.innerHTML = `
        <div class="clue-card">
          <span class="clue-tag">THE CHOIR OF BROKEN CLOCKS</span>
          <h4>Investigation Overview</h4>
          <p style="margin-bottom:10px;">Three victims—Thomas Finch (Blackfriar's Square), Evelyn Vance (St. Jude's Charnel), and Arthur Milligan (Pier 7)—were found with 432 Hz brass tuning forks and pocket watches smashed to 11:42.</p>
          <p style="margin-bottom:10px;"><strong>Clues Gathered:</strong> ${state.clues.length} / ${Object.keys(StoryData.clues).length}</p>
          <p><strong>Remember:</strong> Every piece of evidence needed to identify The Horologist can be uncovered with <strong>0 Sanity loss</strong> through sharp legwork and presenting clues—or you can risk your sanity by reading minds directly.</p>
        </div>`;
    }

    els.casebookModal.classList.remove('hidden');
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.onclick = () => {
      Audio.playUiClick();
      openCasebook(btn.dataset.tab);
    };
  });

  // Psyche Modal
  function openPsycheModal() {
    const tier = getPsycheTier(state.sanity);
    const identity = getCompositeIdentity();

    let html = `
      <div class="clue-card" style="margin-bottom:16px;border-color:rgba(181,124,245,0.4);">
        <span class="clue-tag">CURRENT PSYCHOLOGICAL PROFILE</span>
        <h4 style="color:#f3e6ff;font-size:18px;">${identity}</h4>
        <p style="margin-top:6px;">Sanity Remaining: <strong>${state.sanity}%</strong> · State: <strong>${tier.label}</strong></p>
        <p style="margin-top:6px;color:var(--text-muted);">Reading minds grafts the target's dominant psychological compulsion onto your own personality. As traits accumulate, your dialogue, perception, and very identity shift toward the killers and broken souls of London.</p>
      </div>
    `;

    if (state.traits.length === 0) {
      html += `<p style="color:var(--text-muted);padding:8px;">You have not invaded any minds yet. Your personality remains entirely your own.</p>`;
    } else {
      html += state.traits
        .map((tid) => {
          const t = StoryData.traits[tid];
          return `
            <div class="trait-detail-card" style="border-color:${t.color}">
              <span class="clue-tag">INHERITED FROM ${t.source.toUpperCase()} · -${t.sanityCost}% SANITY</span>
              <h4 style="color:${t.color}">${t.name}</h4>
              <p style="margin-bottom:6px;"><em>"${t.shortDesc}"</em></p>
              <p>${t.effectDesc}</p>
            </div>`;
        })
        .join('');
    }

    els.psycheModalContent.innerHTML = html;
    els.psycheModal.classList.remove('hidden');
  }

  // Accusation Modal
  function openAccuseModal() {
    state.accuseSelection = { suspectId: null, motiveId: null };
    els.btnConfirmAccuse.disabled = true;
    els.accuseMotiveWrap.classList.add('hidden');

    const keyClues = ['clue_tuning_fork', 'clue_asylum_roster', 'clue_foundry_blueprint', 'clue_planted_cleaver'].filter((id) =>
      state.clues.includes(id)
    ).length;

    els.accuseReadiness.innerHTML =
      keyClues >= 3
        ? `<strong>Strong Case Ready (${keyClues}/4 key leads found):</strong> You have solid forensic evidence to back your accusation.`
        : `<strong>Thin Evidence Warning (${keyClues}/4 key leads found):</strong> You can still accuse now, but guessing blindly risks hanging an innocent soul.`;

    const candidates = StoryData.npcs.filter((n) => n.id !== 'pike');
    els.accuseSuspects.innerHTML = '';
    candidates.forEach((n) => {
      const btn = document.createElement('button');
      btn.className = 'suspect-pick';
      btn.innerHTML = `<strong>${n.name}</strong><span>${n.role}</span>`;
      btn.onclick = () => {
        Audio.playUiClick();
        state.accuseSelection.suspectId = n.id;
        document.querySelectorAll('.suspect-pick').forEach((el) => el.classList.remove('selected'));
        btn.classList.add('selected');
        els.accuseMotiveWrap.classList.remove('hidden');
        renderMotiveChoices();
      };
      els.accuseSuspects.appendChild(btn);
    });

    els.accuseModal.classList.remove('hidden');
  }

  function renderMotiveChoices() {
    els.accuseMotives.innerHTML = '';
    StoryData.accuseMotives.forEach((m) => {
      const btn = document.createElement('button');
      btn.className = 'dlg-opt';
      btn.innerHTML = `<span>${m.text}</span><span class="opt-tag">SELECT MOTIVE</span>`;
      btn.onclick = () => {
        Audio.playUiClick();
        state.accuseSelection.motiveId = m.id;
        Array.from(els.accuseMotives.children).forEach((c) => (c.style.borderColor = 'rgba(212,164,90,0.24)'));
        btn.style.borderColor = '#cf4452';
        els.btnConfirmAccuse.disabled = false;
      };
      els.accuseMotives.appendChild(btn);
    });
  }

  els.btnConfirmAccuse.onclick = () => {
    Audio.playUiClick();
    els.accuseModal.classList.add('hidden');
    const { suspectId, motiveId } = state.accuseSelection;

    if (suspectId === 'graves' && motiveId === 'motive_resonance') {
      if (state.sanity >= 50) {
        triggerEnding('unbroken_witness');
      } else {
        triggerEnding('mirror_of_monsters');
      }
    } else {
      triggerEnding('wrong_gallows');
    }
  };

  function triggerEnding(kind) {
    state.ended = true;
    closeDialogue();
    els.casebookModal.classList.add('hidden');
    els.psycheModal.classList.add('hidden');
    els.accuseModal.classList.add('hidden');
    els.mindscapeModal.classList.add('hidden');

    const endings = {
      unbroken_witness: {
        badge: 'ENDING I · THE TRUE DETECTIVE',
        title: 'The Unbroken Witness',
        paragraphs: [
          'By dawn, Scotland Yard lanterns flood the Brass Foundry. Beneath the floorboards lies Dr. Nathaniel Graves’s harmonic chamber—hundreds of 432 Hz tuning forks wired to copper resonance plates.',
          'Cornered without his scalpel, Graves stares not at the handcuffs, but at your eyes—shocked that you solved his symphony without letting the psychic fracture swallow your soul. Silas Rook walks free; Lord Ashworth’s 1889 cover-up hits the morning presses.',
          'As rain washes Blackfriar’s cobbles clean, the ringing behind your temple finally softens. You stared into London’s darkest minds—and came back Arthur Mercer.'
        ]
      },
      mirror_of_monsters: {
        badge: 'ENDING II · PYRRHIC VICTORY',
        title: 'Mirror of Monsters',
        paragraphs: [
          'Inspector Pike’s constables drag Dr. Nathaniel Graves out of the Brass Foundry in irons. The Horologist is caught, his 1889 asylum massacre exposed.',
          'Yet as Graves passes you beneath the crimson dock lantern, he bursts into quiet laughter. Look at yourself in the wet shopfront glass: your posture is Rook’s coiled menace, your stare holds Ashworth’s cold contempt, your pulse ticks with Graves’s clinical detachment.',
          'You solved the murders before hitting zero—but the traits summed inside your skull have remade you into something London should fear just as much.'
        ]
      },
      wrong_gallows: {
        badge: 'ENDING III · MISCARRIAGE OF JUSTICE',
        title: 'A Lamb to the Gallows',
        paragraphs: [
          'On your word, Scotland Yard closes the cordon and drags an innocent suspect toward Newgate Prison. The crowd cheers for a tidy verdict.',
          'Three nights later, beneath a mist-choked lamp on Blackfriar’s Row, a silver pocket watch is found smashed at 11:42. Beside it lies a single brass tuning fork—and across the street, a tall figure in a surgeon’s mackintosh tips his hat to you before vanishing into the fog.'
        ]
      },
      ego_collapse: {
        badge: 'ENDING IV · 0% SANITY — EGO DEATH',
        title: 'The Mind That Swallowed the Man',
        paragraphs: [
          'The last barrier inside your skull shatters like frost-bitten glass. Barnaby’s terror, Rook’s fury, Ashworth’s cruelty, Clara’s guilt, Graves’s icy detachment—all flood into the same narrow room at once.',
          'When Inspector Pike finds you in the fog at dawn, you are holding a brass tuning fork, humming a dead pitch at 432 Hz. You know who killed them all—every detail, every frequency—but there is no longer an "Arthur Mercer" left inside to remember his own name.'
        ]
      }
    };

    const e = endings[kind];
    els.endingBadge.textContent = e.badge;
    els.endingTitle.textContent = e.title;
    els.endingBody.innerHTML = e.paragraphs.map((p) => `<p>${p}</p>`).join('');
    els.endingStats.innerHTML = `
      <div class="stat-box"><strong>${state.sanity}%</strong><span>Final Sanity</span></div>
      <div class="stat-box"><strong>${state.traits.length}</strong><span>Traits Inherited</span></div>
      <div class="stat-box"><strong>${state.clues.length}/${Object.keys(StoryData.clues).length}</strong><span>Clues Found</span></div>
    `;
    els.endingScreen.classList.remove('hidden');
  }

  // Input listeners
  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    keys[key] = true;

    if (!state || !state.started || state.ended) return;

    if (key === 'escape') {
      if (state.activeDialogue) closeDialogue();
      els.casebookModal.classList.add('hidden');
      els.psycheModal.classList.add('hidden');
      els.accuseModal.classList.add('hidden');
      return;
    }

    if (state.activeDialogue) return;

    if (key === 'c') {
      Audio.playUiClick();
      if (els.casebookModal.classList.contains('hidden')) openCasebook();
      else els.casebookModal.classList.add('hidden');
    } else if (key === 'p') {
      Audio.playUiClick();
      if (els.psycheModal.classList.contains('hidden')) openPsycheModal();
      else els.psycheModal.classList.add('hidden');
    } else if (key === 'x') {
      Audio.playUiClick();
      if (els.accuseModal.classList.contains('hidden')) openAccuseModal();
      else els.accuseModal.classList.add('hidden');
    } else if (key === 'e' || key === ' ') {
      if (state.nearestInteractable) {
        handleInteract(state.nearestInteractable);
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
  });

  canvas.addEventListener('mousedown', (e) => {
    if (!state || !state.started || state.ended || isModalOpen() || state.activeDialogue) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    let camX = state.player.x - canvas.width / 2;
    let camY = state.player.y - canvas.height / 2;
    camX = Math.max(0, Math.min(WorldData.width - canvas.width, camX));
    camY = Math.max(0, Math.min(WorldData.height - canvas.height, camY));

    const worldX = clickX + camX;
    const worldY = clickY + camY;

    state.moveTarget = { x: worldX, y: worldY };
    state.pendingInteractTarget = null;

    // Check if player clicked an NPC or hotspot directly
    for (const npc of StoryData.npcs) {
      if (Math.hypot(npc.x - worldX, npc.y - worldY) < 34) {
        state.pendingInteractTarget = { type: 'npc', data: npc, x: npc.x, y: npc.y };
        return;
      }
    }
    for (const hs of WorldData.hotspots) {
      if (Math.hypot(hs.x - worldX, hs.y - worldY) < 34) {
        state.pendingInteractTarget = { type: 'hotspot', data: hs, x: hs.x, y: hs.y };
        return;
      }
    }
  });

  // Button wiring
  els.btnStartGame.onclick = () => {
    Audio.startAmbient();
    Audio.playUiClick();
    els.titleScreen.classList.add('hidden');
    els.hudTop.classList.remove('hidden');
    els.hudBottom.classList.remove('hidden');
    state.started = true;
    updateHud();

    showStoryModal({
      kicker: StoryData.prologue.kicker,
      title: StoryData.prologue.title,
      paragraphs: StoryData.prologue.paragraphs,
      cta: StoryData.prologue.cta
    });
  };

  els.btnRestartGame.onclick = () => {
    Audio.playUiClick();
    state = createInitialState();
    state.started = true;
    els.endingScreen.classList.add('hidden');
    updateHud();
    showStoryModal({
      kicker: StoryData.prologue.kicker,
      title: StoryData.prologue.title,
      paragraphs: StoryData.prologue.paragraphs,
      cta: StoryData.prologue.cta
    });
  };

  els.btnCloseDialogue.onclick = () => {
    Audio.playUiClick();
    closeDialogue();
  };
  els.btnCasebook.onclick = () => {
    Audio.playUiClick();
    openCasebook();
  };
  els.btnCloseCasebook.onclick = () => {
    Audio.playUiClick();
    els.casebookModal.classList.add('hidden');
  };
  els.btnPsyche.onclick = () => {
    Audio.playUiClick();
    openPsycheModal();
  };
  els.btnClosePsyche.onclick = () => {
    Audio.playUiClick();
    els.psycheModal.classList.add('hidden');
  };
  els.btnAccuse.onclick = () => {
    Audio.playUiClick();
    openAccuseModal();
  };
  els.btnCloseAccuse.onclick = () => {
    Audio.playUiClick();
    els.accuseModal.classList.add('hidden');
  };
  els.btnAudio.onclick = () => {
    const next = !Audio.isEnabled();
    Audio.setEnabled(next);
    if (next) Audio.startAmbient();
    els.btnAudio.textContent = next ? '♪ Sound: ON' : '♪ Sound: OFF';
  };

  // Main Game Loop
  function update(dt, now) {
    if (!state.started || state.ended) return;

    const canMove = !isModalOpen() && !state.activeDialogue;
    let vx = 0;
    let vy = 0;

    if (canMove) {
      if (keys['w'] || keys['arrowup']) vy -= 1;
      if (keys['s'] || keys['arrowdown']) vy += 1;
      if (keys['a'] || keys['arrowleft']) vx -= 1;
      if (keys['d'] || keys['arrowright']) vx += 1;

      if (vx !== 0 || vy !== 0) {
        state.moveTarget = null;
        state.pendingInteractTarget = null;
        const len = Math.hypot(vx, vy);
        vx /= len;
        vy /= len;
      } else if (state.moveTarget) {
        const dx = state.moveTarget.x - state.player.x;
        const dy = state.moveTarget.y - state.player.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 8) {
          vx = dx / dist;
          vy = dy / dist;
        } else {
          state.moveTarget = null;
        }
      }
    }

    state.player.moving = vx !== 0 || vy !== 0;

    if (state.player.moving) {
      if (vx < -0.1) state.player.facing = -1;
      if (vx > 0.1) state.player.facing = 1;

      const stepX = state.player.x + vx * state.player.speed * dt;
      const stepY = state.player.y + vy * state.player.speed * dt;

      if (!collidesAt(stepX, state.player.y, state.player.radius)) {
        state.player.x = stepX;
      }
      if (!collidesAt(state.player.x, stepY, state.player.radius)) {
        state.player.y = stepY;
      }

      Audio.playFootstep();
      updateHud();
    }

    findNearestInteractable();

    // Auto-interact if player clicked directly on an NPC or hotspot and walked up
    if (state.pendingInteractTarget) {
      const t = state.pendingInteractTarget;
      if (Math.hypot(t.x - state.player.x, t.y - state.player.y) < 62) {
        state.pendingInteractTarget = null;
        state.moveTarget = null;
        handleInteract(t);
      }
    }

    // Low-sanity whispers & heartbeat atmosphere
    if (state.sanity < 65 && now - lastWhisperAt > (state.sanity < 35 ? 4200 : 7800)) {
      lastWhisperAt = now;
      if (state.traits.length > 0) {
        const tid = state.traits[Math.floor(Math.random() * state.traits.length)];
        spawnWhisper(StoryData.traits[tid].innerVoice);
      } else {
        spawnWhisper('Eleven forty-two... can you hear the brass humming?');
      }
    }

    if (state.sanity < 38 && now - lastHeartbeatAt > 2400) {
      lastHeartbeatAt = now;
      Audio.playHeartbeat();
    }
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    update(dt, now);
    Renderer.renderWorld(ctx, canvas, state, now);
    requestAnimationFrame(loop);
  }

  state = createInitialState();
  requestAnimationFrame(loop);
})();
