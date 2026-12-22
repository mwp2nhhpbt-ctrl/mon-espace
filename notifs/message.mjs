// Heure d'envoi et texte des notifications (fonctions pures, testées dans message.test.mjs).

export const HEURES = { actu: 15, langues: 20 };

const paris = (d) => Object.fromEntries(
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris', hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).formatToParts(d).map((p) => [p.type, p.value]));

export const dateParis = (d) => { const p = paris(d); return `${p.year}-${p.month}-${p.day}`; };

// Millisecondes à attendre jusqu'à l'heure voulue aujourd'hui (0 si elle est déjà passée)
export function attente(heure, maintenant) {
  const p = paris(maintenant);
  const secondes = heure * 3600 - (+p.hour * 3600 + +p.minute * 60 + +p.second);
  return Math.max(0, secondes * 1000);
}

// Si la tâche du matin n'a rien publié aujourd'hui, le texte ne promet pas de nouveauté.
export function message(notif, { actu, langues }, aujourdhui) {
  if (notif === 'actu') {
    const frais = actu?.date === aujourdhui && actu.articles?.length;
    return {
      titre: frais ? "L'actu du jour" : 'Un moment pour lire ?',
      texte: frais ? actu.articles[0].titre : "Pas de nouvelle actu aujourd'hui, mais tes textes en anglais et en espagnol sont là.",
      page: '#/actu'
    };
  }
  const frais = langues?.date === aujourdhui && langues.en && langues.es;
  return {
    titre: frais ? 'Ta leçon du jour' : "5 minutes d'anglais ?",
    texte: frais ? `🇬🇧 ${langues.en.lecon.titre}\n🇪🇸 ${langues.es.lecon.titre}` : 'Pas de nouvelle leçon ce soir : une petite révision à l\'oral suffit.',
    page: '#/langues'
  };
}
