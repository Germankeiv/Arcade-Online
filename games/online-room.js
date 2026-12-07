import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

(() => {
  const params = new URLSearchParams(location.search);
  const roomId = params.get('roomId');
  const playerId = params.get('pid');
  const hostId = params.get('host');
  if (!roomId || !playerId) return;

  const SUPABASE_URL = 'https://qwenwkjcucrndeyayihe.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_4MdR8d9yFHRsGU77dsTqhw_MuxPVfD6';
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

  // Render the same AI roster that the host selected in the lobby on every game page.
  const aiNames = (params.get('aiNames') || '').split('|').map(x => x.trim()).filter(Boolean);
  if (aiNames.length) {
    const roster = document.createElement('aside');
    roster.id = 'gkAiRoster';
    roster.style.cssText = 'position:fixed;z-index:99989;right:12px;top:12px;width:min(220px,45vw);max-height:35vh;overflow:auto;padding:10px 12px;border:1px solid #a99aff88;border-radius:14px;background:#101735eF;color:#f3efff;font:700 12px system-ui;box-shadow:0 8px 28px #0007;pointer-events:none';
    const heading = document.createElement('div');
    heading.textContent = '🤖 AI TEAMMATES · ' + aiNames.length;
    heading.style.cssText = 'font-weight:950;letter-spacing:.06em;margin-bottom:7px;color:#d8ccff';
    roster.append(heading);
    aiNames.forEach((name, index) => {
      const item = document.createElement('div');
      item.textContent = '● ' + name;
      item.style.cssText = 'padding:4px 0;border-top:1px solid #ffffff18;color:#e8e2ff';
      roster.append(item);
    });
    document.addEventListener('DOMContentLoaded', () => document.body.append(roster), { once:true });
    if (document.readyState !== 'loading') document.body.append(roster);
  }
  const page = location.pathname.split('/').pop().replace(/\.html?$/i, '');
  const channel = supabase.channel('gk-game:' + roomId + ':' + page, {
    config: { presence: { key: playerId }, broadcast: { self: false } }
  });
  let replaying = false;
  let sequence = 0;
  const seen = new Map();

  function identify(el) {
    if (!el || el === document || el === window) return null;
    if (el.id) return { id: el.id };
    for (const attr of ['aria-label','placeholder','name','data-choice','data-mode','data-map','data-key','data-dir','data-team','data-action']) {
      if (el.hasAttribute && el.hasAttribute(attr)) return { attr, value: el.getAttribute(attr), tag: el.tagName };
    }
    return { tag: el.tagName, text: (el.textContent || '').trim().slice(0, 70),
      index: [...document.querySelectorAll(el.tagName)].indexOf(el) };
  }
  function findTarget(target) {
    if (!target) return null;
    if (target.id) return document.getElementById(target.id);
    if (target.attr) return [...document.querySelectorAll('[' + target.attr + ']')].find(el => el.getAttribute(target.attr) === target.value && (!target.tag || el.tagName === target.tag)) || null;
    if (target.tag && target.text) return [...document.querySelectorAll(target.tag)].find(el => (el.textContent || '').trim().slice(0,70) === target.text) || null;
    if (target.tag && Number.isInteger(target.index)) return document.querySelectorAll(target.tag)[target.index] || null;
    return null;
  }
  function send(action) {
    if (replaying || !channelReady) return;
    channel.send({ type: 'broadcast', event: 'game-action', payload: {
      player_id: playerId, seq: ++sequence, action
    }}).catch(() => {});
  }
  function apply(action) {
    const el = action.type === 'key' ? document : findTarget(action.target);
    if (!el) return;
    replaying = true;
    try {
      if (action.type === 'click') {
        el.click();
      } else if (action.type === 'value') {
        el.value = action.value ?? '';
        if (action.checked !== undefined && 'checked' in el) el.checked = !!action.checked;
        el.dispatchEvent(new Event(action.eventType || 'input', { bubbles: true }));
      } else if (action.type === 'key') {
        el.dispatchEvent(new KeyboardEvent(action.eventType, {
          key: action.key, code: action.code, bubbles: true, cancelable: true
        }));
      } else if (action.type === 'canvas') {
        const rect = el.getBoundingClientRect();
        const x = rect.left + rect.width * action.x;
        const y = rect.top + rect.height * action.y;
        el.dispatchEvent(new PointerEvent('pointerdown', {
          bubbles: true, cancelable: true, clientX: x, clientY: y,
          pointerId: 1, pointerType: 'mouse', isPrimary: true
        }));
      }
    } finally {
      replaying = false;
    }
  }

  let channelReady = false;
  channel.on('broadcast', { event: 'game-action' }, ({ payload }) => {
    if (!payload || payload.player_id === playerId || !payload.action) return;
    const last = seen.get(payload.player_id) || 0;
    if (payload.seq <= last) return;
    seen.set(payload.player_id, payload.seq);
    apply(payload.action);
  });
  channel.on('presence', { event: 'sync' }, () => {
    const count = Object.values(channel.presenceState()).flat().length;
    let badge = document.getElementById('gkOnlineStatus');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'gkOnlineStatus';
      badge.style.cssText = 'position:fixed;z-index:99990;top:12px;left:12px;padding:8px 12px;border:1px solid #75e9ff66;border-radius:999px;background:#07172ddd;color:#dffaff;font:800 11px system-ui;box-shadow:0 5px 20px #0006';
      document.body.appendChild(badge);
    }
    badge.textContent = '● ROOM LIVE · ' + count + ' PLAYER' + (count === 1 ? '' : 'S') + (hostId ? ' · SHARED SESSION' : '');
  });
  channel.subscribe(async status => {
    if (status === 'SUBSCRIBED') {
      channelReady = true;
      await channel.track({ player_id: playerId, host: playerId === hostId, joined_at: Date.now(), page });
    }
  });

  document.addEventListener('click', event => {
    if (!event.isTrusted || replaying) return;
    const el = event.target.closest('button,[role="button"]');
    if (!el || el.closest('#arcadeSettingsOverlay') || el.closest('#xmasMusicPopup') ||
        /settings|fullscreen|terms|music|lounge|home|backToHub/i.test((el.id || '') + ' ' + (el.textContent || '').slice(0,30))) return;
    send({ type: 'click', target: identify(el) });
  }, true);

  ['input','change'].forEach(type => document.addEventListener(type, event => {
    if (!event.isTrusted || replaying) return;
    const el = event.target;
    if (!el || !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) ||
        el.closest('#arcadeSettingsOverlay') || /music|volume|theme/i.test(el.id || '')) return;
    send({ type: 'value', target: identify(el), value: el.value,
      checked: 'checked' in el ? el.checked : undefined, eventType: type });
  }, true));

  ['keydown','keyup'].forEach(type => window.addEventListener(type, event => {
    if (!event.isTrusted || replaying || event.repeat) return;
    if (/^(INPUT|TEXTAREA)$/.test(event.target?.tagName) || event.target?.isContentEditable) return;
    if (['Escape','F11'].includes(event.key)) return;
    send({ type: 'key', target: null, key: event.key, code: event.code, eventType: type });
  }, true));

  document.addEventListener('pointerdown', event => {
    if (!event.isTrusted || replaying || event.target?.tagName !== 'CANVAS') return;
    const el = event.target, rect = el.getBoundingClientRect();
    send({ type: 'canvas', target: identify(el),
      x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)) });
  }, true);

  window.GKOnlineRoom = {
    roomId, playerId, hostId,
    send: (event, payload) => channelReady && channel.send({ type:'broadcast', event, payload:{...payload, player_id:playerId} })
  };
})();