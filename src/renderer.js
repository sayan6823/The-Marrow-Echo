window.MindReader = window.MindReader || {};

window.MindReader.Renderer = (() => {
  const rainDrops = [];
  for (let i = 0; i < 160; i++) {
    rainDrops.push({
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      len: 12 + Math.random() * 16,
      speed: 550 + Math.random() * 280
    });
  }

  const mistPuffs = [];
  for (let i = 0; i < 28; i++) {
    mistPuffs.push({
      x: Math.random() * 2400,
      y: Math.random() * 1680,
      r: 110 + Math.random() * 160,
      vx: 8 + Math.random() * 12
    });
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function renderWorld(ctx, canvas, state, time) {
    const world = window.MindReader.WorldData;
    const w = canvas.width;
    const h = canvas.height;

    // Camera centered on player with subtle sanity tremor at low sanity
    let camX = state.player.x - w / 2;
    let camY = state.player.y - h / 2;
    camX = Math.max(0, Math.min(world.width - w, camX));
    camY = Math.max(0, Math.min(world.height - h, camY));

    if (state.sanity < 45) {
      const intensity = (45 - state.sanity) / 45;
      camX += Math.sin(time * 0.017) * intensity * 2.2;
      camY += Math.cos(time * 0.021) * intensity * 1.8;
    }

    ctx.save();
    ctx.fillStyle = '#090c13';
    ctx.fillRect(0, 0, w, h);
    ctx.translate(-camX, -camY);

    // 1. Cobblestone Base Ground
    ctx.fillStyle = '#11151f';
    ctx.fillRect(0, 0, world.width, world.height);

    // Subtle cobblestone grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.022)';
    ctx.lineWidth = 1;
    const startX = Math.floor(camX / 48) * 48;
    const startY = Math.floor(camY / 32) * 32;
    ctx.beginPath();
    for (let x = startX; x < camX + w + 48; x += 48) {
      ctx.moveTo(x, camY);
      ctx.lineTo(x, camY + h);
    }
    for (let y = startY; y < camY + h + 32; y += 32) {
      ctx.moveTo(camX, y);
      ctx.lineTo(camX + w, y);
    }
    ctx.stroke();

    // 2. Paved Boulevards & Sidewalk Curbs
    world.roads.forEach((road) => {
      ctx.fillStyle = '#181c28';
      ctx.fillRect(road.x, road.y, road.w, road.h);
      ctx.strokeStyle = 'rgba(212, 164, 90, 0.14)';
      ctx.lineWidth = 2;
      ctx.strokeRect(road.x, road.y, road.w, road.h);

      // Center cobble seam
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.setLineDash([12, 14]);
      ctx.beginPath();
      if (road.w > road.h) {
        ctx.moveTo(road.x, road.y + road.h / 2);
        ctx.lineTo(road.x + road.w, road.y + road.h / 2);
      } else {
        ctx.moveTo(road.x + road.w / 2, road.y);
        ctx.lineTo(road.x + road.w / 2, road.y + road.h);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // 3. Thames Riverfront
    world.waterZones.forEach((wz) => {
      const grad = ctx.createLinearGradient(wz.x, wz.y, wz.x, wz.y + wz.h);
      grad.addColorStop(0, '#0a1824');
      grad.addColorStop(1, '#050b12');
      ctx.fillStyle = grad;
      ctx.fillRect(wz.x, wz.y, wz.w, wz.h);

      // Pier boardwalk edge
      ctx.fillStyle = '#2d231b';
      ctx.fillRect(wz.x, wz.y - 16, wz.w, 16);
      ctx.strokeStyle = '#5c4632';
      ctx.lineWidth = 2;
      ctx.strokeRect(wz.x, wz.y - 16, wz.w, 16);

      // Ripples
      ctx.strokeStyle = 'rgba(130, 175, 210, 0.18)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 18; i++) {
        const rx = wz.x + ((i * 110 + time * 0.02) % (wz.w - 80)) + 20;
        const ry = wz.y + 28 + (i % 4) * 34;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + 44, ry);
        ctx.stroke();
      }
    });

    // 4. Rain Puddles with light reflection
    world.puddles.forEach((p) => {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(30, 44, 66, 0.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 164, 90, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Ripple ring
      const ring = ((time * 0.0014 + p.x) % 1);
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.rx * 0.2 + ring * 18, p.ry * 0.2 + ring * 7, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(212, 180, 120, ${0.32 * (1 - ring)})`;
      ctx.stroke();
      ctx.restore();
    });

    // 5. Buildings (Old London Brick, Mansard Roofs, Glowing Windows, Signs)
    world.buildings.forEach((b) => {
      // Drop shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.fillRect(b.x + 10, b.y + 12, b.w, b.h);

      // Lower brick facade
      ctx.fillStyle = b.wallColor;
      ctx.fillRect(b.x, b.y, b.w, b.h);

      // Pitched/Mansard Roof
      const roofH = Math.round(b.h * 0.54);
      ctx.fillStyle = b.roofColor;
      ctx.fillRect(b.x + 4, b.y + 4, b.w - 8, roofH);

      // Roof ridge highlight
      ctx.strokeStyle = b.trimColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);
      ctx.beginPath();
      ctx.moveTo(b.x + 14, b.y + roofH * 0.5);
      ctx.lineTo(b.x + b.w - 14, b.y + roofH * 0.5);
      ctx.stroke();

      // Chimneys
      ctx.fillStyle = '#15171e';
      ctx.fillRect(b.x + 28, b.y + 14, 22, 18);
      ctx.fillRect(b.x + b.w - 52, b.y + 14, 22, 18);

      // Arched glowing Victorian windows along lower facade
      const winY = b.y + roofH + 18;
      const winW = 24;
      const winH = 34;
      const cols = Math.max(2, Math.floor((b.w - 40) / 56));
      const spacing = (b.w - cols * winW) / (cols + 1);
      for (let i = 0; i < cols; i++) {
        const wx = b.x + spacing + i * (winW + spacing);
        // Window glow halo
        const glowGrad = ctx.createRadialGradient(
          wx + winW / 2, winY + winH / 2, 4,
          wx + winW / 2, winY + winH / 2, 42
        );
        glowGrad.addColorStop(0, hexToRgba(b.windowGlow, 0.35));
        glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(wx - 28, winY - 22, winW + 56, winH + 54);

        ctx.fillStyle = b.windowGlow;
        ctx.fillRect(wx, winY, winW, winH);
        // Mullion cross
        ctx.strokeStyle = '#181416';
        ctx.lineWidth = 2;
        ctx.strokeRect(wx, winY, winW, winH);
        ctx.beginPath();
        ctx.moveTo(wx + winW / 2, winY);
        ctx.lineTo(wx + winW / 2, winY + winH);
        ctx.moveTo(wx, winY + winH * 0.45);
        ctx.lineTo(wx + winW, winY + winH * 0.45);
        ctx.stroke();
      }

      // Clockface on Blackfriar Spire
      if (b.isTower) {
        const cx = b.x + b.w / 2;
        const cy = b.y + 52;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#f3d8a0';
        ctx.fill();
        ctx.strokeStyle = '#2d241b';
        ctx.lineWidth = 3;
        ctx.stroke();
        // Hands stuck at 11:42
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - 5, cy - 12);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - 12, cy + 12);
        ctx.stroke();
      }

      // Brass / Painted Building Signboard
      if (b.sign) {
        ctx.font = 'bold 10px Consolas, monospace';
        const tw = ctx.measureText(b.sign).width + 16;
        const sx = b.x + (b.w - tw) / 2;
        const sy = b.y + b.h - 22;
        ctx.fillStyle = 'rgba(10, 12, 18, 0.9)';
        ctx.fillRect(sx, sy, tw, 17);
        ctx.strokeStyle = b.trimColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(sx, sy, tw, 17);
        ctx.fillStyle = '#e7d8be';
        ctx.textAlign = 'center';
        ctx.fillText(b.sign, b.x + b.w / 2, sy + 12);
      }
    });

    // 6. Hotspots (Crime Scenes & Physical Clues)
    world.hotspots.forEach((hs) => {
      const collected = state.clues.includes(hs.clueId);
      const pulse = 0.65 + 0.35 * Math.sin(time * 0.005 + hs.x);

      if (hs.kind === 'corpse') {
        // Chalk / crime silhouette & police lantern ring
        ctx.save();
        ctx.strokeStyle = collected ? 'rgba(160, 170, 190, 0.35)' : `rgba(220, 74, 88, ${0.75 * pulse})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(hs.x, hs.y, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Stylized silhouette figure
        ctx.fillStyle = hs.id === 'crime_scene_1' ? '#241f29' : 'rgba(210, 215, 225, 0.14)';
        ctx.beginPath();
        ctx.ellipse(hs.x, hs.y + 4, 15, 7, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(hs.x - 12, hs.y - 2, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        // Clue glint
        ctx.save();
        ctx.beginPath();
        ctx.arc(hs.x, hs.y, 9 + pulse * 4, 0, Math.PI * 2);
        ctx.fillStyle = collected ? 'rgba(120, 130, 145, 0.18)' : `rgba(240, 179, 94, ${0.28 * pulse})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(hs.x, hs.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = collected ? '#6d7785' : '#f4c56a';
        ctx.fill();
        ctx.restore();
      }

      if (!collected) {
        ctx.font = 'bold 10px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = hs.kind === 'corpse' ? '#ff99a4' : '#f6cf83';
        ctx.fillText(hs.kind === 'corpse' ? 'CRIME SCENE' : 'CLUE', hs.x, hs.y - 20);
      }
    });

    // 7. NPCs
    const story = window.MindReader.StoryData;
    story.npcs.forEach((npc) => {
      const readAlready = state.mindReadIds.includes(npc.id);
      drawCharacter(ctx, npc.x, npc.y, {
        coatColor: npc.coatColor,
        hatColor: '#16161d',
        accentColor: npc.accentColor,
        walking: false,
        facing: 1,
        psychicAura: readAlready ? 0.45 : 0,
        time
      });

      // Nameplate
      ctx.font = '600 11px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(8, 10, 16, 0.78)';
      const nw = ctx.measureText(npc.name).width + 14;
      ctx.fillRect(npc.x - nw / 2, npc.y - 44, nw, 17);
      ctx.fillStyle = readAlready ? '#cfa3ff' : '#efe6d5';
      ctx.fillText(npc.name, npc.x, npc.y - 32);
    });

    // 8. Low-Sanity Hallucinatory Watchers in the Fog
    if (state.sanity < 50) {
      const count = state.sanity < 25 ? 4 : 2;
      for (let i = 0; i < count; i++) {
        const angle = time * 0.0004 + i * 2.1;
        const hx = state.player.x + Math.cos(angle) * 260;
        const hy = state.player.y + Math.sin(angle) * 190;
        const flicker = 0.25 + 0.2 * Math.sin(time * 0.01 + i);
        ctx.save();
        ctx.globalAlpha = flicker;
        ctx.fillStyle = '#05030a';
        ctx.beginPath();
        ctx.ellipse(hx, hy, 12, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d458ff';
        ctx.fillRect(hx - 4, hy - 14, 2, 2);
        ctx.fillRect(hx + 2, hy - 14, 2, 2);
        ctx.restore();
      }
    }

    // 9. Player (Arthur Mercer)
    const traitAura = Math.min(1, state.traits.length * 0.22);
    drawCharacter(ctx, state.player.x, state.player.y, {
      coatColor: state.sanity < 40 ? '#2b1826' : '#252a36',
      hatColor: '#121318',
      accentColor: state.traits.length > 0 ? '#b57cf5' : '#d4a45a',
      walking: state.player.moving,
      facing: state.player.facing,
      psychicAura: traitAura,
      isPlayer: true,
      time
    });

    // Click move marker
    if (state.moveTarget) {
      ctx.beginPath();
      ctx.arc(state.moveTarget.x, state.moveTarget.y, 8, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 164, 90, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 10. Streetlamps & Dynamic Warm/Noir Light Pools
    world.lamps.forEach((lamp) => {
      // Lamp post pole
      ctx.fillStyle = '#0b0d12';
      ctx.fillRect(lamp.x - 3, lamp.y - 42, 6, 44);
      ctx.fillStyle = lamp.color;
      ctx.beginPath();
      ctx.arc(lamp.x, lamp.y - 44, 5, 0, Math.PI * 2);
      ctx.fill();

      // Additive glow
      const flicker = 0.94 + 0.06 * Math.sin(time * 0.008 + lamp.x);
      const grad = ctx.createRadialGradient(
        lamp.x, lamp.y - 20, 6,
        lamp.x, lamp.y - 20, lamp.radius * flicker
      );
      grad.addColorStop(0, hexToRgba(lamp.color, 0.28));
      grad.addColorStop(0.45, hexToRgba(lamp.color, 0.09));
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(lamp.x, lamp.y - 20, lamp.radius * flicker, 0, Math.PI * 2);
      ctx.fill();
    });

    // Player brass lantern glow
    const pGrad = ctx.createRadialGradient(
      state.player.x, state.player.y - 8, 8,
      state.player.x, state.player.y - 8, 175
    );
    const lanternColor = state.sanity < 45 ? '#b57cf5' : '#f0b35e';
    pGrad.addColorStop(0, hexToRgba(lanternColor, 0.2));
    pGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(state.player.x, state.player.y - 8, 175, 0, Math.PI * 2);
    ctx.fill();

    // 11. Drifting London Fog Patches
    mistPuffs.forEach((m) => {
      const mx = (m.x + time * 0.012 * (m.vx / 10)) % (world.width + 200) - 100;
      const g = ctx.createRadialGradient(mx, m.y, 10, mx, m.y, m.r);
      g.addColorStop(0, 'rgba(130, 148, 176, 0.065)');
      g.addColorStop(1, 'rgba(130, 148, 176, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(mx, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // 12. Interaction Prompt above nearest interactable
    if (state.nearestInteractable) {
      const target = state.nearestInteractable;
      const label = `[E] ${target.promptLabel}`;
      ctx.font = 'bold 11px Consolas, monospace';
      const pw = ctx.measureText(label).width + 18;
      const px = target.x - pw / 2;
      const py = target.y - 68;
      ctx.fillStyle = 'rgba(12, 15, 24, 0.92)';
      ctx.fillRect(px, py, pw, 22);
      ctx.strokeStyle = '#f0b35e';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(px, py, pw, 22);
      ctx.fillStyle = '#ffebc2';
      ctx.textAlign = 'center';
      ctx.fillText(label, target.x, py + 15);
    }

    ctx.restore();

    // 13. Screen-Space Diagonal Rain
    ctx.save();
    ctx.strokeStyle = state.sanity < 35 ? 'rgba(205, 165, 245, 0.22)' : 'rgba(180, 200, 230, 0.19)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    rainDrops.forEach((r) => {
      const rx = (r.x + time * 0.11) % w;
      const ry = (r.y + time * (r.speed / 1000)) % h;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 4, ry + r.len);
    });
    ctx.stroke();
    ctx.restore();
  }

  function drawCharacter(ctx, x, y, opts) {
    const bob = opts.walking ? Math.sin(opts.time * 0.015) * 2.5 : Math.sin(opts.time * 0.003 + x) * 0.8;

    ctx.save();
    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 13, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Psychic / Trait aura
    if (opts.psychicAura > 0) {
      ctx.beginPath();
      ctx.arc(x, y - 4, 22 + Math.sin(opts.time * 0.008) * 3, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(181, 124, 245, ${0.42 * opts.psychicAura})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Trenchcoat / Torso
    ctx.fillStyle = opts.coatColor;
    ctx.beginPath();
    ctx.roundRect(x - 10, y - 12 + bob, 20, 24, 5);
    ctx.fill();
    ctx.strokeStyle = '#090a0e';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Collar / Scarf accent
    ctx.fillStyle = opts.accentColor;
    ctx.fillRect(x - 4, y - 11 + bob, 8, 5);

    // Head
    ctx.fillStyle = '#dec9b0';
    ctx.beginPath();
    ctx.arc(x, y - 18 + bob, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Hat / Fedora for Player or Hair for NPCs
    if (opts.isPlayer) {
      ctx.fillStyle = opts.hatColor;
      ctx.fillRect(x - 11, y - 23 + bob, 22, 3.5);
      ctx.fillRect(x - 7, y - 29 + bob, 14, 7);
    }

    // Glowing eyes if corrupted
    if (opts.isPlayer && opts.psychicAura > 0.35) {
      ctx.fillStyle = '#d699ff';
      ctx.fillRect(x - 3, y - 18 + bob, 2, 2);
      ctx.fillRect(x + 2, y - 18 + bob, 2, 2);
    }

    ctx.restore();
  }

  function drawDetectivePortrait(canvas, sanity, traits) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background shifts from warm slate to bruised violet/crimson
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    if (sanity >= 75) {
      bg.addColorStop(0, '#18202e');
      bg.addColorStop(1, '#0b0e14');
    } else if (sanity >= 50) {
      bg.addColorStop(0, '#241c30');
      bg.addColorStop(1, '#0c0b12');
    } else if (sanity >= 25) {
      bg.addColorStop(0, '#36143b');
      bg.addColorStop(1, '#120712');
    } else {
      bg.addColorStop(0, '#4f0c1d');
      bg.addColorStop(1, '#0b0308');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Trait fracture shards radiating behind head
    const story = window.MindReader.StoryData;
    traits.forEach((tid, idx) => {
      const t = story.traits[tid];
      if (!t) return;
      ctx.strokeStyle = t.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w / 2, h / 2);
      const ang = -Math.PI + (idx + 1) * (Math.PI / (traits.length + 1));
      ctx.lineTo(w / 2 + Math.cos(ang) * 40, h / 2 + Math.sin(ang) * 40);
      ctx.stroke();
    });

    // Shoulders / Coat
    ctx.fillStyle = sanity < 40 ? '#2b1624' : '#212734';
    ctx.beginPath();
    ctx.moveTo(8, h);
    ctx.quadraticCurveTo(w / 2, h - 24, w - 8, h);
    ctx.fill();

    // Face
    ctx.fillStyle = sanity < 50 ? '#c8b4ab' : '#dec6b0';
    ctx.beginPath();
    ctx.ellipse(w / 2, 34, 13, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dark under-eye shadow increases as sanity drops
    if (sanity < 75) {
      ctx.fillStyle = `rgba(36, 14, 40, ${Math.min(0.65, (80 - sanity) / 90)})`;
      ctx.fillRect(w / 2 - 9, 32, 6, 4);
      ctx.fillRect(w / 2 + 3, 32, 6, 4);
    }

    // Eyes
    const eyeGlow = traits.length >= 2 || sanity < 55;
    ctx.fillStyle = eyeGlow ? '#d88cff' : '#1b1d24';
    ctx.fillRect(w / 2 - 7, 30, 4, 3);
    ctx.fillRect(w / 2 + 3, 30, 4, 3);

    // Mouth shifts from firm line to grim/twisted smirk at low sanity
    ctx.strokeStyle = '#3b2826';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (sanity < 35) {
      ctx.moveTo(w / 2 - 5, 42);
      ctx.quadraticCurveTo(w / 2, 45, w / 2 + 6, 39);
    } else {
      ctx.moveTo(w / 2 - 5, 42);
      ctx.lineTo(w / 2 + 5, 42);
    }
    ctx.stroke();

    // Fedora
    ctx.fillStyle = '#11131a';
    ctx.fillRect(w / 2 - 20, 21, 40, 5);
    ctx.fillRect(w / 2 - 13, 10, 26, 12);
  }

  function drawNpcPortrait(canvas, npc, wasMindRead) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w * 0.7);
    bg.addColorStop(0, wasMindRead ? '#2f1a45' : '#1d2433');
    bg.addColorStop(1, '#090b10');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Shoulders
    ctx.fillStyle = npc.coatColor;
    ctx.beginPath();
    ctx.moveTo(12, h);
    ctx.quadraticCurveTo(w / 2, h - 42, w - 12, h);
    ctx.fill();

    // Collar accent
    ctx.fillStyle = npc.accentColor;
    ctx.fillRect(w / 2 - 10, h - 24, 20, 24);

    // Head
    ctx.fillStyle = '#dbc2aa';
    ctx.beginPath();
    ctx.ellipse(w / 2, 50, 21, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = npc.hairColor;
    ctx.beginPath();
    ctx.arc(w / 2, 38, 22, Math.PI, 0);
    ctx.fill();

    // Eyes
    ctx.fillStyle = wasMindRead ? '#d6a4ff' : '#1b1d24';
    ctx.fillRect(w / 2 - 11, 46, 6, 4);
    ctx.fillRect(w / 2 + 5, 46, 6, 4);

    // Mouth
    ctx.strokeStyle = '#402c28';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 7, 63);
    ctx.lineTo(w / 2 + 7, 63);
    ctx.stroke();
  }

  return {
    renderWorld,
    drawDetectivePortrait,
    drawNpcPortrait
  };
})();
