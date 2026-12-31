/* Rappeurs français : catégorie demandée en soirée le 31/12/2026, dans tous les jeux de noms, de mots, de thèmes et de questions.
   Seulement des rappeurs très connus. Questions du quiz vérifiées sur Wikipédia le 31/12/2026. */
{const K='Rappeurs français';
CARDS[K]="Jul,Booba,Kaaris,PNL,Nekfeu,Orelsan,Ninho,SCH,Soprano,Gims,Black M,Sexion d'Assaut,IAM,Akhenaton,NTM,JoeyStarr,Kool Shen,MC Solaar,Diam's,Rohff,La Fouine,Sinik,Kery James,Lacrim,Niska,Gazo,Tiakola,PLK,Vald,Lomepal,Bigflo et Oli,Koba LaD,Heuss l'Enfoiré,Alonzo,Rim'K,Doc Gynéco,MHD,Maes,SDM,Werenoi,Freeze Corleone,Laylow,Gradur,Médine,Youssoupha,Grand Corps Malade,Disiz,113,Psy 4 de la Rime,Naps,Moha La Squale,Gringe".split(',');
/* Ils étaient aussi dans « Chanteurs et chanteuses » : une seule fois suffit */
const r=new Set(CARDS[K]);CARDS['Chanteurs et chanteuses']=CARDS['Chanteurs et chanteuses'].filter(x=>!r.has(x));
PAIRS[K]="Jul|SCH,Booba|Kaaris,Booba|Rohff,Nekfeu|Orelsan,IAM|NTM,Soprano|Gims,PNL|Bigflo et Oli,Ninho|Niska,Gazo|Tiakola,Black M|Gims,JoeyStarr|Kool Shen,MC Solaar|Doc Gynéco,Orelsan|Vald,La Fouine|Booba,Sexion d'Assaut|Psy 4 de la Rime,PLK|Ninho,Jul|Soprano,Alonzo|SCH,Rim'K|Lacrim,Kery James|Youssoupha,SDM|Gazo,Koba LaD|Niska,Diam's|Sinik,Lomepal|Nekfeu,Heuss l'Enfoiré|Jul,Akhenaton|JoeyStarr,Rohff|La Fouine,MHD|Niska,Orelsan|Gringe,Maes|Ninho,Grand Corps Malade|MC Solaar,Kaaris|Lacrim".split(',');
NICHE.push(K);
TRIO[K]="Jul,Booba,Kaaris,Nekfeu,Orelsan,Ninho,SCH,Soprano,Gims,Black M,Diam's,Rohff,La Fouine,Sinik,Kery James,Lacrim,Niska,Gazo,Tiakola,PLK,Vald,Alonzo,Rim'K,JoeyStarr,Kool Shen,MC Solaar,Akhenaton,MHD,Maes,SDM,Laylow,Gradur,Youssoupha,Grand Corps Malade,Disiz,Bigflo,Oli,Ademo de PNL,N.O.S de PNL,Gringe,Heuss l'Enfoiré,Médine".split(',');
THEMES[K]="Rappeurs français,Rappeurs de Marseille,Rappeurs de région parisienne,Chansons de Jul,Chansons de Booba,Chansons de Gims ou de la Sexion d'Assaut,Chansons de Ninho,Chansons d'Orelsan,Chansons de Soprano,Chansons de rap français,Groupes et duos de rap français,Rappeurs des années 90 et 2000,Rappeurs qui ont commencé après 2015,Feats entre deux rappeurs français,Albums de rap français,Mots d'argot qu'on entend dans le rap,Marques citées dans le rap,Choses qu'on voit dans un clip de rap".split(',');
QUIZ[K]=`Quel rappeur s'appelle en vrai Élie Yaffa ?|Booba|Kaaris|Rohff|La Fouine
Quel rappeur s'appelle en vrai Julien Mari ?|Jul|SCH|Vald|PLK
Quel rappeur s'appelle en vrai Aurélien Cotentin ?|Orelsan|Nekfeu|Vald|Gringe
Quel rappeur s'appelle en vrai Ken Samaras ?|Nekfeu|Orelsan|Lomepal|PLK
Quel rappeur s'appelle en vrai Gandhi Djuna ?|Gims|Black M|Niska|Youssoupha
Quel rappeur s'appelle en vrai William Nzobazola ?|Ninho|Niska|Gazo|SDM
Quel rappeur s'appelle en vrai Julien Schwarzer ?|SCH|Jul|Lacrim|Sinik
Quelle rappeuse s'appelle en vrai Mélanie Georgiades ?|Diam's|Shay|Chilla|Lala &ce
Dans quel aéroport Booba et Kaaris se sont-ils battus en 2018 ?|Orly|Roissy|Marseille-Provence|Nice
Avec quel rappeur Booba s'est-il battu dans un aéroport en 2018 ?|Kaaris|Rohff|La Fouine|Gims
De quel groupe Booba faisait-il partie avec Ali ?|Lunatic|Ministère A.M.E.R.|113|Mafia K'1 Fry
De quelle ville vient Jul ?|Marseille|Toulouse|Lyon|Nice
Quel rappeur a un signe de la main qui forme les lettres de son nom ?|Jul|Orelsan|Soprano|Vald
Qui a allumé le chaudron olympique à Marseille en 2024 ?|Jul|Soprano|SCH|Zinédine Zidane
Quel rappeur a réuni les artistes marseillais de 13'Organisé ?|Jul|Soprano|Alonzo|Akhenaton
Quelle chanson de 2020 réunit Jul, SCH, Naps et d'autres rappeurs de Marseille ?|Bande organisée|Tchikita|Au DD|Sapés comme jamais
Qui chante Tchikita ?|Jul|Gims|Naps|Soprano
Que veut dire PNL, le nom du duo ?|Peace N' Lovés|Pour Nos Loups|Paris Nord Label|Pas de Nouvelle Liste
Quel est le lien entre les deux membres de PNL ?|Ils sont frères|Ils sont cousins|Ils sont beaux-frères|Ce sont des amis d'école
Quel groupe a tourné une partie de son clip Au DD à la tour Eiffel ?|PNL|IAM|Sexion d'Assaut|NTM
De quelle ville viennent Bigflo et Oli ?|Toulouse|Bordeaux|Montpellier|Marseille
Quel est le lien entre Bigflo et Oli ?|Ils sont frères|Ils sont cousins|Ils sont voisins|Ils sont père et fils
Qui chante Dommage, élue chanson de l'année aux Victoires de la musique 2018 ?|Bigflo et Oli|Orelsan|Soprano|Nekfeu
De quel groupe viennent Gims et Black M ?|Sexion d'Assaut|Psy 4 de la Rime|113|1995
Avec quel rappeur Gims chante-t-il Sapés comme jamais ?|Niska|Black M|Ninho|Kaaris
Qui chante Bella, sortie en 2013 ?|Gims|Black M|Soprano|Stromae
Qui chante Sur ma route, sortie en 2014 ?|Black M|Gims|Soprano|La Fouine
Dans quel groupe Soprano et Alonzo ont-ils commencé ?|Psy 4 de la Rime|IAM|Sexion d'Assaut|113
Qui chante Cosmo ?|Soprano|Gims|Jul|Black M
Quel rappeur a été juré de The Voice Kids à partir de 2018 ?|Soprano|Orelsan|Booba|Kaaris
Avec qui Orelsan forme-t-il les Casseurs Flowters ?|Gringe|Vald|Nekfeu|Lomepal
Sur quel rappeur porte la série documentaire Montre jamais ça à personne ?|Orelsan|Nekfeu|Jul|Booba
Qui a sorti l'album Civilisation en 2021 ?|Orelsan|Ninho|Damso|Nekfeu
Qui chante Basique ?|Orelsan|Vald|Nekfeu|Lomepal
Qui chante La Quête ?|Orelsan|Bigflo et Oli|Soprano|Grand Corps Malade
Quel rappeur a tourné avec Catherine Deneuve dans Tout nous sépare ?|Nekfeu|Orelsan|JoeyStarr|Kaaris
Comment s'appelle le premier album solo de Nekfeu, sorti en 2015 ?|Feu|Cyborg|Or noir|Civilisation
Qui a sorti l'album Dans ma bulle ?|Diam's|Vitaa|Amel Bent|Kenza Farah
Qui chante La Boulette ?|Diam's|Vitaa|Sinik|Rohff
Qui forme le groupe NTM avec JoeyStarr ?|Kool Shen|Akhenaton|MC Solaar|Doc Gynéco
De quel département vient le groupe NTM ?|La Seine-Saint-Denis|Le Val-de-Marne|Les Hauts-de-Seine|Les Yvelines
Quel groupe chante Laisse pas traîner ton fils ?|NTM|IAM|113|Psy 4 de la Rime
Quel rappeur chante Bouge de là, sortie en 1990 ?|MC Solaar|Doc Gynéco|Akhenaton|JoeyStarr
De quel groupe Rim'K est-il membre ?|113|Lunatic|NTM|Sexion d'Assaut
Quel groupe chante Tonton du bled ?|113|IAM|NTM|Sexion d'Assaut
Qui a sorti l'album Première consultation en 1996 ?|Doc Gynéco|MC Solaar|Booba|Kery James
Quel groupe a sorti L'École du micro d'argent en 1997 ?|IAM|NTM|113|Sexion d'Assaut
Quel groupe chante Je danse le Mia ?|IAM|NTM|Psy 4 de la Rime|113
De quelle ville vient le groupe IAM ?|Marseille|Paris|Lyon|Toulouse
Qui chante Réseaux, restée onze semaines numéro 1 en France ?|Niska|Ninho|Booba|PLK
Quel style de musique MHD a-t-il rendu célèbre ?|L'afro trap|La drill|Le zouk|Le raï
Qui chante Tchoin ?|Kaaris|Booba|Niska|Gradur
Qui a sorti l'album Or noir en 2013 ?|Kaaris|Booba|La Fouine|Rohff
Quel rappeur a sorti les albums JVLIVS ?|SCH|Ninho|Laylow|Lacrim
Qui a sorti l'album Destin en 2019 ?|Ninho|Niska|PLK|Maes
Quel rappeur est né à Alençon, en Normandie ?|Orelsan|Vald|Nekfeu|Bigflo`.split('\n').map(l=>l.split('|'))}
