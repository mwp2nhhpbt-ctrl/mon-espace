// Envoie une notification à l'iPhone. Lancé par .github/workflows/notifs.yml.
// Les journaux GitHub sont publics : ne jamais y afficher l'abonnement ni la clé.
import { readFile } from 'node:fs/promises';
import { setTimeout as pause } from 'node:timers/promises';
import * as webpush from 'web-push';
import { HEURES, attente, dateParis, message } from './message.mjs';

const { IPHONE, NOTIF, ATTENDRE } = process.env;

if (!IPHONE) {
  console.log("::notice::Le secret IPHONE n'existe pas encore : rien à envoyer.");
  process.exit(0);
}
if (!(NOTIF in HEURES)) throw new Error('Notification inconnue');

let code;
try { code = JSON.parse(IPHONE); } catch { /* message sans contenu secret ci-dessous */ }
if (!code?.abonnement?.endpoint || !code.publique || !code.privee) {
  console.log("::error::Le code collé dans le secret IPHONE est incomplet. Recopie-le depuis l'appli.");
  process.exit(1);
}

if (ATTENDRE === 'oui') await pause(attente(HEURES[NOTIF], new Date()));

const lire = async (f) => {
  try { return JSON.parse(await readFile(new URL(`../data/${f}.json`, import.meta.url), 'utf8')); } catch { return null; }
};
const contenu = message(NOTIF, { actu: await lire('actu'), langues: await lire('langues') }, dateParis(new Date()));

try {
  const r = await webpush.sendNotification(code.abonnement, JSON.stringify(contenu), {
    vapidDetails: { subject: 'https://mwp2nhhpbt-ctrl.github.io/mon-espace/', publicKey: code.publique, privateKey: code.privee },
    TTL: 3 * 3600, // téléphone éteint : abandon après 3 h
    urgency: 'high'
  });
  console.log(`Notification « ${NOTIF} » acceptée (${r.statusCode}).`);
} catch (e) {
  const perime = e.statusCode === 404 || e.statusCode === 410;
  console.log(`::error::Envoi refusé (${e.statusCode || 'réseau'}).${perime ? " L'abonnement a expiré : réactive les notifs dans l'appli." : ''}`);
  process.exit(1);
}
