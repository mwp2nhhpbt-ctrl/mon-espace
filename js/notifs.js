// Activation des notifications (iPhone). Les envois partent de .github/workflows/notifs.yml.
// La clé privée et l'abonnement sont créés ici, sur l'appareil : ils ne sortent que dans le code
// que Hugues colle lui-même dans les secrets GitHub (le dépôt est public).
import { icon } from './modules.js';

const KEY = 'mon-espace:push';
const DEPOT = 'https://github.com/mwp2nhhpbt-ctrl/mon-espace';
const lire = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const ecrire = (v) => localStorage.setItem(KEY, JSON.stringify(v));

const versB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const depuisB64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function cles() {
  const v = lire();
  if (v.publique && v.privee) return v;
  const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const n = { publique: versB64(await crypto.subtle.exportKey('raw', k.publicKey)), privee: (await crypto.subtle.exportKey('jwk', k.privateKey)).d };
  ecrire(n);
  return n;
}

const surIphone = () => /iPhone/.test(navigator.userAgent);
const installee = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;

export async function monterNotifs(zone, revoir = false) {
  if (!surIphone()) return;
  const carte = (html) => {
    zone.innerHTML = `<section class="card notifs"><div class="card-head"><h2>${icon('bell')} Notifications</h2></div>${html}</section>`;
  };
  if (!installee()) return carte('<p>Pour recevoir les notifs, ouvre Mon Espace depuis son icône sur l\'écran d\'accueil, pas dans Safari.</p>');
  if (!('PushManager' in window) || !('Notification' in window)) return carte('<p>Ton iPhone doit être en iOS 16.4 ou plus récent. Va dans Réglages, Général, Mise à jour logicielle.</p>');
  if (Notification.permission === 'denied') return carte('<p>Les notifs sont bloquées. Va dans Réglages, Notifications, Mon Espace, puis active « Autoriser les notifications ».</p>');

  const reg = await navigator.serviceWorker.ready;
  const abo = await reg.pushManager.getSubscription();
  // Clés prêtes avant l'appui : l'iPhone exige que l'abonnement suive directement le geste.
  const v = await cles();

  if (!abo) {
    carte(`<p>${v.confirme ? "L'iPhone a coupé les notifs. Réactive-les, puis remplace le code sur GitHub." : 'Deux par jour : l\'actu à 15h et ta leçon à 20h.'}</p>
      <button class="btn" data-activer>Activer les notifs</button><p class="notifs-err" role="alert" hidden></p>`);
    zone.querySelector('[data-activer]').addEventListener('click', async () => {
      try {
        await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: depuisB64(v.publique) });
        monterNotifs(zone);
      } catch {
        if (Notification.permission === 'denied') return monterNotifs(zone);
        const err = zone.querySelector('.notifs-err');
        err.textContent = "L'activation n'a pas marché. Vérifie ta connexion et réessaie.";
        err.hidden = false;
      }
    });
    return;
  }

  if (v.confirme === abo.endpoint && !revoir) {
    zone.parentNode.append(zone); // tout est réglé : simple rappel en bas de page
    zone.innerHTML = `<p class="notifs-ok">${icon('bell', 16)} Notifs à 15h et 20h <button data-revoir>Revoir le code</button></p>`;
    zone.querySelector('[data-revoir]').addEventListener('click', () => monterNotifs(zone, true));
    return;
  }

  const code = JSON.stringify({ abonnement: abo.toJSON(), publique: v.publique, privee: v.privee });
  const lien = `${DEPOT}/settings/secrets/actions/${v.confirme ? 'IPHONE' : 'new'}`;
  carte(`<p>C'est autorisé. Il reste à donner le code à GitHub, une seule fois :</p>
    <ol>
      <li><button class="btn small" data-copier>${icon('copy', 16)} Copier le code</button></li>
      <li><a class="btn small ghost" href="${lien}" target="_blank" rel="noopener">Ouvrir GitHub ${icon('arrow', 16)}</a></li>
      <li>${v.confirme ? '' : 'Dans « Name », écris <strong>IPHONE</strong>. '}Dans « Secret », colle le code, puis appuie sur le bouton vert.</li>
    </ol>
    <p class="notifs-note">Ce code est secret : ne l'envoie à personne, même pas à Claude.</p>
    <textarea data-code readonly hidden aria-label="Code à copier"></textarea>
    <button class="btn small ghost" data-fini>C'est fait</button>`);
  zone.querySelector('[data-copier]').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(code); b.textContent = 'Code copié ✓'; } catch {
      const t = zone.querySelector('[data-code]');
      t.value = code; t.hidden = false; t.select();
    }
  });
  zone.querySelector('[data-fini]').addEventListener('click', () => {
    ecrire({ ...lire(), confirme: abo.endpoint });
    monterNotifs(zone);
  });
}
