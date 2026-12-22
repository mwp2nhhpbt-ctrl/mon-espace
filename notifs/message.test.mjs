import test from 'node:test';
import assert from 'node:assert/strict';
import { attente, dateParis, message } from './message.mjs';

test("attend jusqu'à l'heure de Paris, été comme hiver", () => {
  assert.equal(attente(15, new Date('2026-12-22T13:00:00Z')), 3600e3);
  assert.equal(attente(15, new Date('2027-07-01T12:00:00Z')), 3600e3);
  assert.equal(attente(15, new Date('2026-12-22T14:20:00Z')), 0);
});
test('date de Paris', () => assert.equal(dateParis(new Date('2026-12-22T23:30:00Z')), '2026-12-23'));
test('contenu du jour ou message neutre', () => {
  const d = { actu: { date: '2026-12-22', articles: [{ titre: 'Titre' }] }, langues: { date: '2026-12-22', en: { lecon: { titre: 'A' } }, es: { lecon: { titre: 'B' } } } };
  assert.equal(message('actu', d, '2026-12-22').texte, 'Titre');
  assert.equal(message('langues', d, '2026-12-22').texte, '🇬🇧 A\n🇪🇸 B');
  assert.match(message('actu', d, '2026-12-23').texte, /Pas de nouvelle/);
  assert.match(message('langues', { actu: null, langues: null }, '2026-12-23').texte, /Pas de nouvelle/);
});
