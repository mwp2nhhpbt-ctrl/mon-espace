/* Quiz, suite. Une ligne : question|bonne réponse|trois fausses. */
const QPLUS={"Géographie":`Quel fleuve traverse Le Caire ?|Le Nil|Le Niger|Le Congo|Le Jourdain
Quel fleuve traverse Londres ?|La Tamise|La Severn|La Seine|Le Shannon
Quel fleuve traverse Rome ?|Le Tibre|Le Pô|L'Arno|L'Adige
Quel fleuve traverse Lyon avec la Saône ?|Le Rhône|La Loire|L'Isère|La Durance
Quelle rivière rejoint l'Ille à Rennes ?|La Vilaine|La Rance|La Mayenne|Le Blavet
Dans quel océan se trouve l'île Maurice ?|L'océan Indien|L'océan Pacifique|L'océan Atlantique|L'océan Arctique
Dans quel océan se trouve la Polynésie française ?|L'océan Pacifique|L'océan Indien|L'océan Atlantique|L'océan Austral
Quel détroit sépare l'Espagne du Maroc ?|Gibraltar|Le Bosphore|Ormuz|Messine
Quel canal relie la mer Rouge à la Méditerranée ?|Le canal de Suez|Le canal de Panama|Le canal de Corinthe|Le canal de Kiel
Quel est le plus grand océan du monde ?|Le Pacifique|L'Atlantique|L'océan Indien|L'Arctique
Quel est le plus grand désert chaud du monde ?|Le Sahara|Le Gobi|Le Kalahari|Le désert d'Arabie
Dans quel pays se trouve le mont Kilimandjaro ?|La Tanzanie|Le Kenya|L'Éthiopie|L'Ouganda
Dans quel pays se trouvent les temples d'Angkor ?|Le Cambodge|La Thaïlande|Le Vietnam|Le Laos
Dans quel pays se trouve le Taj Mahal ?|L'Inde|Le Pakistan|L'Iran|Le Bangladesh
Dans quel pays se trouve la ville de Marrakech ?|Le Maroc|La Tunisie|L'Algérie|L'Égypte
Dans quel pays se trouve Dubaï ?|Les Émirats arabes unis|Le Qatar|L'Arabie saoudite|Oman
Dans quel pays se trouve la ville de Cracovie ?|La Pologne|La Tchéquie|L'Autriche|La Hongrie
Dans quel pays se trouve la ville de Porto ?|Le Portugal|L'Espagne|Le Brésil|L'Italie
Dans quel pays se trouve la Transylvanie ?|La Roumanie|La Hongrie|La Bulgarie|La Serbie
Dans quel pays se trouve la Cappadoce, connue pour ses montgolfières ?|La Turquie|La Grèce|L'Arménie|L'Iran
À quel pays appartient l'île de Pâques ?|Le Chili|Le Pérou|L'Équateur|La France
À quel pays appartiennent les îles Galápagos ?|L'Équateur|Le Chili|La Colombie|Le Costa Rica
À quel pays appartient la Crète ?|La Grèce|L'Italie|La Turquie|Chypre
À quel pays appartient l'île de Bali ?|L'Indonésie|La Thaïlande|Les Philippines|La Malaisie
À quel pays appartient Madère ?|Le Portugal|L'Espagne|L'Italie|Le Maroc
À quel pays appartient la Sardaigne ?|L'Italie|L'Espagne|La France|La Grèce
À quel pays est rattaché le Groenland ?|Le Danemark|La Norvège|L'Islande|Le Canada
Quelle est la capitale de l'Afrique du Sud où siège le gouvernement ?|Pretoria|Johannesburg|Durban|Port Elizabeth
Quelle est la capitale de la Norvège ?|Oslo|Bergen|Stockholm|Helsinki
Quelle est la capitale de la Finlande ?|Helsinki|Turku|Oslo|Tallinn
Quelle est la capitale du Vietnam ?|Hanoï|Hô Chi Minh-Ville|Phnom Penh|Vientiane
Quelle est la capitale du Sénégal ?|Dakar|Saint-Louis|Thiès|Abidjan
Quelle est la capitale du Cameroun ?|Yaoundé|Douala|Libreville|Bangui
Quelle est la capitale de la Colombie ?|Bogota|Medellín|Cali|Carthagène
Quelle est la capitale de l'Arabie saoudite ?|Riyad|Djeddah|La Mecque|Doha
Quelle est la capitale de l'Ukraine ?|Kiev|Odessa|Lviv|Minsk
Quelle est la capitale de l'Irlande ?|Dublin|Cork|Belfast|Galway
Quelle est la capitale de l'Écosse ?|Édimbourg|Glasgow|Aberdeen|Inverness
Quelle est la capitale du pays de Galles ?|Cardiff|Swansea|Bristol|Newport
Quelle est la capitale du Honduras ?|Tegucigalpa|San Salvador|Managua|San José
Quelle est la capitale de l'État de Californie ?|Sacramento|Los Angeles|San Francisco|San Diego
Quelle ville est la préfecture du Finistère ?|Quimper|Brest|Vannes|Lorient
Quelle ville est la préfecture du Morbihan ?|Vannes|Lorient|Quimper|Saint-Brieuc
Dans quelle ville se trouve la place Stanislas ?|Nancy|Metz|Strasbourg|Lille
Dans quelle ville se trouve la place Bellecour ?|Lyon|Marseille|Toulouse|Grenoble
Quelle ville est surnommée la Ville rose ?|Toulouse|Albi|Montpellier|Bordeaux
Quel est le sommet le plus haut des Pyrénées ?|L'Aneto|Le Vignemale|Le pic du Midi|Le Canigou
Quel volcan a détruit Pompéi ?|Le Vésuve|L'Etna|Le Stromboli|Le Santorin
Sur quelle île se trouve l'Etna ?|La Sicile|La Sardaigne|Capri|La Corse
Sur quelle île se trouve le piton de la Fournaise ?|La Réunion|La Martinique|La Guadeloupe|Mayotte
Quel État américain est le plus grand ?|L'Alaska|Le Texas|La Californie|Le Montana
Combien d'étoiles y a-t-il sur le drapeau des États-Unis ?|50|48|51|52
Quel pays a une feuille d'érable sur son drapeau ?|Le Canada|Le Liban|Chypre|La Norvège
Quel pays a un cèdre sur son drapeau ?|Le Liban|La Syrie|La Jordanie|Israël
Quel pays a un drapeau qui n'est pas un rectangle ?|Le Népal|Le Bhoutan|Le Sri Lanka|Le Bangladesh
Quelle langue parle-t-on surtout au Brésil ?|Le portugais|L'espagnol|Le brésilien|L'italien
Combien de langues nationales a la Suisse ?|4|2|3|5
Quel est le seul pays d'Amérique du Sud où l'on parle officiellement néerlandais ?|Le Suriname|Le Guyana|La Bolivie|L'Uruguay
Quel pays est enclavé entièrement dans l'Afrique du Sud ?|Le Lesotho|Le Botswana|La Namibie|Le Zimbabwe
Quel pays s'appelait autrefois Ceylan ?|Le Sri Lanka|Le Myanmar|Le Bangladesh|La Malaisie
Quel pays s'appelait autrefois la Haute-Volta ?|Le Burkina Faso|Le Bénin|Le Niger|Le Ghana
Quel pays s'appelait autrefois la Perse ?|L'Iran|L'Irak|La Syrie|L'Afghanistan`,
"Histoire":`Quel roi de France était surnommé le Roi-Soleil ?|Louis XIV|Louis XV|François Ier|Henri IV
Quel jour de 1789 est prise la Bastille ?|Le 14 juillet|Le 4 août|Le 10 août|Le 21 janvier
Quelle reine de France est guillotinée en 1793 ?|Marie-Antoinette|Catherine de Médicis|Anne d'Autriche|Marie Leszczynska
Dans quelle ville Jeanne d'Arc est-elle brûlée ?|Rouen|Orléans|Reims|Paris
Dans quelle ville sont sacrés presque tous les rois de France ?|Reims|Paris|Versailles|Saint-Denis
Qui était le chef des Gaulois à Alésia ?|Vercingétorix|Ambiorix|Clovis|Brennus
Quel général romain gagne à Alésia ?|Jules César|Auguste|Pompée|Marc Antoine
Quel empereur romain fait construire un mur au nord de l'Angleterre ?|Hadrien|Néron|Trajan|Caligula
Qui prend le pouvoir en Russie en octobre 1917 ?|Lénine|Staline|Gorbatchev|Khrouchtchev
Qui était le dernier tsar de Russie ?|Nicolas II|Alexandre III|Pierre le Grand|Ivan le Terrible
Quel archiduc est assassiné à Sarajevo en 1914 ?|François-Ferdinand|François-Joseph|Maximilien|Rodolphe
Quel jour est signé l'armistice de 1918 ?|Le 11 novembre|Le 8 mai|Le 6 juin|Le 14 juillet
Quel jour a lieu le Débarquement en Normandie ?|Le 6 juin 1944|Le 8 mai 1945|Le 18 juin 1940|Le 25 août 1944
Sur quelle ville est lancée la première bombe atomique ?|Hiroshima|Nagasaki|Tokyo|Osaka
Quelle base américaine le Japon attaque-t-il en décembre 1941 ?|Pearl Harbor|Guantánamo|Midway|Okinawa
Depuis quelle ville de Gaulle lance-t-il l'appel du 18 juin ?|Londres|Alger|Bordeaux|Brazzaville
Qui dirigeait le régime de Vichy ?|Philippe Pétain|Édouard Daladier|Paul Reynaud|Léon Blum
Qui unifie la Résistance avant d'être arrêté en 1943 ?|Jean Moulin|Pierre Brossolette|Raymond Aubrac|Guy Môquet
Quel président américain est assassiné à Dallas ?|John F. Kennedy|Abraham Lincoln|Richard Nixon|Ronald Reagan
Quel président américain démissionne après le Watergate ?|Richard Nixon|Gerald Ford|Jimmy Carter|Lyndon Johnson
Quel président américain abolit l'esclavage à la fin de la guerre de Sécession ?|Abraham Lincoln|George Washington|Thomas Jefferson|Ulysses Grant
Qui est le premier président des États-Unis ?|George Washington|Thomas Jefferson|Benjamin Franklin|Abraham Lincoln
Quel pays offre la statue de la Liberté aux États-Unis ?|La France|Le Royaume-Uni|L'Italie|L'Espagne
Qui est le premier homme dans l'espace ?|Youri Gagarine|Neil Armstrong|Alan Shepard|John Glenn
Qui est la première femme dans l'espace ?|Valentina Terechkova|Sally Ride|Claudie Haigneré|Svetlana Savitskaïa
En quelle année marche-t-on sur la Lune pour la première fois ?|1969|1959|1965|1972
Quelle ministre fait voter la loi sur l'avortement en 1975 ?|Simone Veil|Simone de Beauvoir|Édith Cresson|Gisèle Halimi
Qui est la première femme Première ministre en France ?|Édith Cresson|Élisabeth Borne|Simone Veil|Ségolène Royal
Combien de femmes Henri VIII a-t-il épousées ?|6|3|4|8
Quel navigateur trouve la route des Indes par le sud de l'Afrique ?|Vasco de Gama|Magellan|Jacques Cartier|Amerigo Vespucci
Quel Malouin explore le Saint-Laurent, au Canada ?|Jacques Cartier|Robert Surcouf|Samuel de Champlain|La Pérouse
Quel était le métier de Robert Surcouf, à Saint-Malo ?|Corsaire|Architecte|Chirurgien|Armurier
Quelle duchesse de Bretagne a épousé deux rois de France ?|Anne de Bretagne|Jeanne de Penthièvre|Aliénor d'Aquitaine|Claude de France
Quel conquistador renverse l'Empire aztèque ?|Hernán Cortés|Francisco Pizarro|Vasco de Balboa|Christophe Colomb
Quel empire conquiert Francisco Pizarro ?|L'Empire inca|L'Empire aztèque|L'Empire maya|L'Empire ottoman
Quel peuple a construit Chichén Itzá ?|Les Mayas|Les Incas|Les Aztèques|Les Olmèques
Quel pharaon a un tombeau découvert presque intact en 1922 ?|Toutânkhamon|Ramsès II|Khéops|Akhenaton
Quelle pierre a permis de déchiffrer les hiéroglyphes ?|La pierre de Rosette|La pierre de Lune|La pierre noire|La pierre de Carnac
Qui déchiffre les hiéroglyphes ?|Champollion|Bonaparte|Howard Carter|Mérimée
Qui invente l'imprimerie à caractères mobiles en Europe ?|Gutenberg|Galilée|Léonard de Vinci|Denis Papin
Quel savant est condamné pour avoir dit que la Terre tourne ?|Galilée|Newton|Copernic|Kepler
Qui dirigeait l'Espagne jusqu'en 1975 ?|Franco|Salazar|Mussolini|Juan Carlos
Quel dictateur dirigeait l'Italie pendant la Seconde Guerre mondiale ?|Mussolini|Franco|Salazar|Badoglio
Quel dictateur chilien prend le pouvoir en 1973 ?|Pinochet|Videla|Stroessner|Batista
Avec qui Fidel Castro fait-il la révolution cubaine ?|Che Guevara|Simón Bolívar|Emiliano Zapata|Salvador Allende
Quel régime sépare Noirs et Blancs en Afrique du Sud jusqu'en 1991 ?|L'apartheid|La ségrégation raciale fédérale|Le colonat|Le protectorat
Qui mène l'Inde vers l'indépendance par la non-violence ?|Gandhi|Indira Gandhi|Tagore|Ambedkar
Dans quelle ville explose un réacteur nucléaire en avril 1986 ?|Tchernobyl|Fukushima|Three Mile Island|Minsk
Quelle monnaie utilisait-on en France avant l'euro ?|Le franc|Le florin|La livre|Le mark
En quelle année les pièces et billets en euros arrivent-ils en France ?|2002|1999|2000|2004
Quel président succède à François Mitterrand ?|Jacques Chirac|Nicolas Sarkozy|Valéry Giscard d'Estaing|Édouard Balladur
Quel président français meurt pendant son mandat en 1974 ?|Georges Pompidou|Charles de Gaulle|René Coty|Vincent Auriol
En quelle année la cathédrale Notre-Dame de Paris brûle-t-elle ?|2019|2017|2018|2020
Qui était Premier ministre britannique pendant presque toute la Seconde Guerre mondiale ?|Winston Churchill|Neville Chamberlain|Tony Blair|Anthony Eden
Quelle Première ministre britannique était surnommée la Dame de fer ?|Margaret Thatcher|Theresa May|Elizabeth II|Liz Truss`,
"Sciences et nature":`Combien de pattes a une araignée ?|8|6|10|12
Combien de pattes a un insecte ?|6|8|4|10
Quel est le plus gros animal du monde ?|La baleine bleue|L'éléphant d'Afrique|Le requin-baleine|Le cachalot
Quel mammifère sait vraiment voler ?|La chauve-souris|L'écureuil volant|Le lémurien|Le phalanger
Quel mammifère pond des œufs ?|L'ornithorynque|Le koala|Le castor|Le tatou
Que mange presque uniquement le koala ?|De l'eucalyptus|Du bambou|Des fourmis|Des baies
Que mange surtout le panda géant ?|Du bambou|De l'eucalyptus|Du poisson|Des noix
Quel est le plus grand félin du monde ?|Le tigre|Le lion|Le jaguar|Le léopard
Quel oiseau pond le plus gros œuf ?|L'autruche|L'émeu|Le casoar|Le condor
Comment s'appelle la femelle du sanglier ?|La laie|La biche|La hase|La truie
Comment s'appelle la femelle du lièvre ?|La hase|La laie|La lapine|La renarde
Comment s'appelle le petit du cerf ?|Le faon|Le marcassin|Le levraut|Le chevreau
Quel insecte transmet le paludisme ?|Le moustique|La mouche tsé-tsé|La tique|La puce
Quel animal fait un barrage dans les rivières ?|Le castor|La loutre|Le ragondin|Le rat musqué
Quel poisson remonte les rivières pour se reproduire ?|Le saumon|Le thon|La sardine|Le bar
Que devient un têtard ?|Une grenouille|Un lézard|Un poisson|Une anguille
Quel organe fabrique l'insuline ?|Le pancréas|Le foie|La rate|Le rein
Quel organe filtre le sang et produit l'urine ?|Le rein|Le foie|La vessie|La rate
Combien de dents a un adulte, dents de sagesse comprises ?|32|28|30|36
Quel est l'os le plus long du corps ?|Le fémur|Le tibia|L'humérus|Le péroné
Où se trouve le plus petit os du corps ?|Dans l'oreille|Dans le nez|Dans l'orteil|Dans le poignet
Quel groupe sanguin est appelé donneur universel ?|O négatif|AB positif|A positif|B négatif
Quelle vitamine le corps fabrique-t-il grâce au soleil ?|La vitamine D|La vitamine C|La vitamine A|La vitamine K
Quelle maladie vient d'un manque de vitamine C ?|Le scorbut|Le rachitisme|La goutte|L'anémie
Que mesure un sismographe ?|Les tremblements de terre|La pression|Le vent|La profondeur
Que mesure un anémomètre ?|La vitesse du vent|L'humidité|La lumière|Le bruit
Que mesure un hygromètre ?|L'humidité|La pression|La température|L'altitude
Que mesure-t-on en décibels ?|Le bruit|La lumière|La chaleur|Le courant
Que mesure-t-on en volts ?|La tension électrique|La puissance|La résistance|Le magnétisme
À quelle température l'eau bout-elle au niveau de la mer ?|100 °C|90 °C|110 °C|120 °C
Combien font 0 kelvin en degrés Celsius, en gros ?|−273|−100|−196|0
Quelle est la formule chimique de l'eau ?|H2O|CO2|O2|HO2
Quel gaz fait les bulles du soda ?|Le dioxyde de carbone|L'oxygène|L'azote|L'hélium
Quel est le métal liquide à température ambiante ?|Le mercure|Le plomb|L'étain|Le zinc
De quoi est fait un diamant ?|De carbone|De silice|De calcium|D'aluminium
Avec quoi mélange-t-on le cuivre pour faire du bronze ?|De l'étain|Du zinc|Du plomb|Du fer
Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Mercure|Saturne
Quelle planète a les anneaux les plus visibles ?|Saturne|Neptune|Mars|Uranus
Quelle est la planète la plus éloignée du Soleil ?|Neptune|Uranus|Pluton|Saturne
Quelle est l'étoile la plus proche de la Terre ?|Le Soleil|Proxima du Centaure|Sirius|L'étoile polaire
Comment s'appelle notre galaxie ?|La Voie lactée|Andromède|Orion|Cassiopée
Qui formule la théorie de la relativité ?|Albert Einstein|Isaac Newton|Niels Bohr|Stephen Hawking
Quel savant a écrit L'Origine des espèces ?|Charles Darwin|Louis Pasteur|Gregor Mendel|Jean-Baptiste Lamarck
Quel savant met au point le vaccin contre la rage ?|Louis Pasteur|Alexander Fleming|Robert Koch|Edward Jenner
Comment s'appelle la peur des araignées ?|L'arachnophobie|L'agoraphobie|L'acrophobie|L'ophiophobie
Comment s'appelle la peur des espaces fermés ?|La claustrophobie|L'agoraphobie|L'acrophobie|La nyctophobie
Combien de côtés a un heptagone ?|7|6|8|9
Combien de côtés a un dodécagone ?|12|10|11|20
Quel est le seul nombre premier pair ?|2|0|4|1
Combien de minutes y a-t-il dans une journée ?|1 440|1 200|1 640|2 400
Combien de zéros y a-t-il dans un milliard ?|9|6|8|12
Quel arbre donne des glands ?|Le chêne|Le hêtre|Le châtaignier|L'érable
Quel arbre donne des samares, ces graines en hélice ?|L'érable|Le chêne|Le peuplier|Le marronnier
Quelle couche de l'atmosphère nous protège des ultraviolets ?|La couche d'ozone|La mésosphère|L'ionosphère|L'exosphère
Que cause surtout l'attraction de la Lune ?|Les marées|Les séismes|Les saisons|Les orages
Quel type de roche vient de la lave refroidie ?|Le basalte|Le calcaire|Le grès|L'ardoise
Que signifie ADN ?|Acide désoxyribonucléique|Acide diribonucléique|Acide de nitrogène|Agent double nucléique`,
"Livres et peinture":`Quel détective habite au 221B Baker Street ?|Sherlock Holmes|Hercule Poirot|Arsène Lupin|Miss Marple
Qui a créé Hercule Poirot ?|Agatha Christie|Arthur Conan Doyle|Georges Simenon|Patricia Highsmith
Qui a créé le commissaire Maigret ?|Georges Simenon|Agatha Christie|Fred Vargas|Maurice Leblanc
Qui a créé Arsène Lupin ?|Maurice Leblanc|Gaston Leroux|Jules Verne|Alexandre Dumas
Qui a créé Harry Potter ?|J. K. Rowling|Suzanne Collins|Stephenie Meyer|C. S. Lewis
Qui a écrit Le Monde de Narnia ?|C. S. Lewis|J. R. R. Tolkien|Philip Pullman|Roald Dahl
Qui a écrit Charlie et la Chocolaterie ?|Roald Dahl|Lewis Carroll|Mark Twain|J. M. Barrie
Qui a écrit Alice au pays des merveilles ?|Lewis Carroll|Roald Dahl|Charles Dickens|J. M. Barrie
Qui a écrit Hunger Games ?|Suzanne Collins|Veronica Roth|J. K. Rowling|Stephenie Meyer
Qui a écrit Ça, avec un clown tueur ?|Stephen King|Dean Koontz|Clive Barker|H. P. Lovecraft
Qui a écrit Orgueil et Préjugés ?|Jane Austen|Emily Brontë|Virginia Woolf|Mary Shelley
Qui a écrit Les Hauts de Hurlevent ?|Emily Brontë|Jane Austen|Charlotte Brontë|George Eliot
Qui a écrit Oliver Twist ?|Charles Dickens|Mark Twain|Oscar Wilde|Jack London
Qui a écrit Croc-Blanc ?|Jack London|Mark Twain|Ernest Hemingway|Rudyard Kipling
Qui a écrit Le Livre de la jungle ?|Rudyard Kipling|Jack London|Daniel Defoe|Edgar Rice Burroughs
Qui a écrit Robinson Crusoé ?|Daniel Defoe|Jonathan Swift|Robert Louis Stevenson|Jules Verne
Qui a écrit L'Île au trésor ?|Robert Louis Stevenson|Daniel Defoe|Jules Verne|Herman Melville
Qui a écrit Crime et Châtiment ?|Fiodor Dostoïevski|Léon Tolstoï|Anton Tchekhov|Nicolas Gogol
Qui a écrit Gatsby le Magnifique ?|F. Scott Fitzgerald|Ernest Hemingway|John Steinbeck|William Faulkner
Qui a écrit Des souris et des hommes ?|John Steinbeck|William Faulkner|Jack London|Mark Twain
Qui a écrit Candide ?|Voltaire|Rousseau|Diderot|Montesquieu
Qui a écrit Phèdre ?|Jean Racine|Pierre Corneille|Molière|Marivaux
Qui a écrit Les Fourberies de Scapin ?|Molière|Beaumarchais|Marivaux|Racine
Qui a écrit Le Mariage de Figaro ?|Beaumarchais|Marivaux|Molière|Musset
Qui a écrit Huis clos ?|Jean-Paul Sartre|Albert Camus|Jean Anouilh|Boris Vian
Dans quelle pièce entend-on « L'enfer, c'est les autres » ?|Huis clos|Rhinocéros|Antigone|Les Mains sales
Qui a écrit L'Écume des jours ?|Boris Vian|Raymond Queneau|Romain Gary|Marcel Aymé
Qui a écrit La Vie devant soi ?|Romain Gary|Boris Vian|Albert Camus|Patrick Modiano
Qui a écrit La Gloire de mon père ?|Marcel Pagnol|Jean Giono|Marcel Proust|Marcel Aymé
Qui a écrit À la recherche du temps perdu ?|Marcel Proust|André Gide|Paul Valéry|Marcel Pagnol
Qui a écrit Les Misérables ?|Victor Hugo|Émile Zola|Honoré de Balzac|Eugène Sue
Qui a écrit L'Alchimiste ?|Paulo Coelho|Gabriel García Márquez|Isabel Allende|Luis Sepúlveda
Qui a écrit Le Vieux qui lisait des romans d'amour ?|Luis Sepúlveda|Paulo Coelho|Pablo Neruda|Jorge Luis Borges
Qui a écrit La Maison aux esprits ?|Isabel Allende|Gabriel García Márquez|Julio Cortázar|Laura Esquivel
Qui a écrit Stupeur et Tremblements ?|Amélie Nothomb|Marguerite Duras|Annie Ernaux|Virginie Despentes
Quelle Française reçoit le prix Nobel de littérature en 2022 ?|Annie Ernaux|Leïla Slimani|Virginie Despentes|Amélie Nothomb
Qui a écrit Le Deuxième Sexe ?|Simone de Beauvoir|Simone Veil|Marguerite Duras|George Sand
Dans quelle ville se passe Roméo et Juliette ?|Vérone|Venise|Florence|Padoue
Dans quelle pièce entend-on « Être ou ne pas être » ?|Hamlet|Macbeth|Othello|Le Roi Lear
Comment s'appelle le chien de Tintin ?|Milou|Idéfix|Rantanplan|Snoopy
Comment s'appelle le chien d'Obélix ?|Idéfix|Milou|Rantanplan|Pif
Quel est le métier d'Obélix ?|Livreur de menhirs|Forgeron|Poissonnier|Barde
Comment s'appelle le barde du village d'Astérix ?|Assurancetourix|Abraracourcix|Panoramix|Ordralfabétix
Comment s'appelle le cheval de Lucky Luke ?|Jolly Jumper|Tornado|Petit Tonnerre|Bucéphale
Qui a peint La Joconde ?|Léonard de Vinci|Michel-Ange|Raphaël|Titien
Qui a peint le plafond de la chapelle Sixtine ?|Michel-Ange|Raphaël|Léonard de Vinci|Le Caravage
Qui a peint une série de nymphéas à Giverny ?|Claude Monet|Édouard Manet|Auguste Renoir|Paul Cézanne
Qui a peint Le Déjeuner sur l'herbe ?|Édouard Manet|Claude Monet|Edgar Degas|Gustave Courbet
Quel peintre est connu pour ses danseuses ?|Edgar Degas|Paul Gauguin|Georges Seurat|Henri Matisse
Qui a peint Le Radeau de la Méduse ?|Théodore Géricault|Eugène Delacroix|Jacques-Louis David|Ingres
Qui a peint Le Sacre de Napoléon ?|Jacques-Louis David|Ingres|Delacroix|Géricault
Qui a peint une pipe avec la phrase « Ceci n'est pas une pipe » ?|René Magritte|Salvador Dalí|Marcel Duchamp|Joan Miró
Quelle artiste mexicaine est connue pour ses autoportraits ?|Frida Kahlo|Tamara de Lempicka|Georgia O'Keeffe|Tarsila do Amaral
Quel artiste a peint des boîtes de soupe Campbell ?|Andy Warhol|Roy Lichtenstein|Keith Haring|Jackson Pollock
Quel Japonais a dessiné La Grande Vague de Kanagawa ?|Hokusai|Hiroshige|Utamaro|Murakami
Qui a exposé un urinoir en le signant R. Mutt ?|Marcel Duchamp|Man Ray|Pablo Picasso|Yves Klein`,
"Cinéma et musique":`Qui a réalisé Jurassic Park ?|Steven Spielberg|James Cameron|George Lucas|Ridley Scott
Qui a créé Star Wars ?|George Lucas|Steven Spielberg|J. J. Abrams|James Cameron
Qui a réalisé Avatar ?|James Cameron|Peter Jackson|Christopher Nolan|Michael Bay
Qui a réalisé Inception ?|Christopher Nolan|Denis Villeneuve|David Fincher|James Cameron
Qui a réalisé Fight Club ?|David Fincher|Quentin Tarantino|Christopher Nolan|Danny Boyle
Qui a réalisé Trainspotting ?|Danny Boyle|Guy Ritchie|Ken Loach|David Fincher
Qui a réalisé la trilogie du Seigneur des anneaux ?|Peter Jackson|Ridley Scott|Guillermo del Toro|Sam Raimi
Qui a réalisé Dune, sorti en 2021 ?|Denis Villeneuve|Christopher Nolan|David Lynch|Ridley Scott
Qui a réalisé Barbie, sorti en 2023 ?|Greta Gerwig|Sofia Coppola|Emerald Fennell|Patty Jenkins
Qui a réalisé Lost in Translation ?|Sofia Coppola|Greta Gerwig|Jane Campion|Kathryn Bigelow
Qui a réalisé Anatomie d'une chute ?|Justine Triet|Céline Sciamma|Maïwenn|Julia Ducournau
Qui a réalisé Portrait de la jeune fille en feu ?|Céline Sciamma|Justine Triet|Maïwenn|Rebecca Zlotowski
Qui a réalisé Les 400 Coups ?|François Truffaut|Jean-Luc Godard|Claude Chabrol|Éric Rohmer
Qui a réalisé À bout de souffle ?|Jean-Luc Godard|François Truffaut|Jean-Pierre Melville|Louis Malle
Qui a réalisé Les Demoiselles de Rochefort ?|Jacques Demy|Agnès Varda|Claude Lelouch|François Truffaut
Qui a réalisé Un prophète ?|Jacques Audiard|Mathieu Kassovitz|Olivier Marchal|Cédric Klapisch
Qui a réalisé L'Auberge espagnole ?|Cédric Klapisch|Cédric Jimenez|Pedro Almodóvar|Guillaume Canet
Dans quelle ville se passe L'Auberge espagnole ?|Barcelone|Madrid|Séville|Valence
Qui joue Jack Sparrow ?|Johnny Depp|Orlando Bloom|Brad Pitt|Hugh Jackman
Qui joue Neo dans Matrix ?|Keanu Reeves|Tom Cruise|Will Smith|Brad Pitt
Qui joue Wolverine dans les premiers X-Men ?|Hugh Jackman|Russell Crowe|Chris Hemsworth|Gerard Butler
Qui joue Maximus dans Gladiator ?|Russell Crowe|Gerard Butler|Mel Gibson|Brad Pitt
Qui joue Terminator ?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Dolph Lundgren
Qui joue Rocky ?|Sylvester Stallone|Arnold Schwarzenegger|Robert De Niro|Mark Wahlberg
Qui joue Joker dans The Dark Knight ?|Heath Ledger|Joaquin Phoenix|Jared Leto|Jack Nicholson
Qui joue Joker dans le film de 2019 ?|Joaquin Phoenix|Heath Ledger|Jared Leto|Willem Dafoe
Qui joue Hermione dans Harry Potter ?|Emma Watson|Emma Stone|Emma Roberts|Bonnie Wright
Qui joue Amélie Poulain ?|Audrey Tautou|Marion Cotillard|Mélanie Laurent|Romane Bohringer
Pour quel rôle Marion Cotillard gagne-t-elle un Oscar ?|Édith Piaf|Coco Chanel|Dalida|Jeanne d'Arc
Pour quel film Jean Dujardin gagne-t-il un Oscar ?|The Artist|OSS 117|Brice de Nice|J'accuse
Avec qui Omar Sy joue-t-il dans Intouchables ?|François Cluzet|Gad Elmaleh|Vincent Cassel|Fred Testot
Dans Star Wars, qui est le père de Luke Skywalker ?|Dark Vador|Obi-Wan Kenobi|Palpatine|Han Solo
Dans Le Roi lion, comment s'appelle le père de Simba ?|Mufasa|Scar|Timon|Rafiki
Dans Toy Story, comment s'appelle le cow-boy ?|Woody|Buzz|Rex|Andy
Dans Le Monde de Nemo, quel poisson est Nemo ?|Un poisson-clown|Un chirurgien bleu|Un poisson rouge|Un poisson-lune
Dans Matrix, quelle pilule fait découvrir la vérité ?|La rouge|La bleue|La verte|La blanche
Dans Retour vers le futur, quelle voiture voyage dans le temps ?|Une DeLorean|Une Mustang|Une Porsche|Une Cadillac
Dans Breaking Bad, quel est le métier de Walter White au départ ?|Prof de chimie|Pharmacien|Comptable|Médecin
Dans Peaky Blinders, dans quelle ville vivent les Shelby ?|Birmingham|Londres|Manchester|Liverpool
Dans La Casa de papel, où a lieu le premier braquage ?|La fabrique de la monnaie|Un casino|Le musée du Prado|Une prison
Dans Stranger Things, comment s'appelle la fille aux pouvoirs ?|Eleven, ou Onze en VF|Max|Nancy|Robin
Dans Les Simpson, dans quelle ville vit la famille ?|Springfield|Quahog|South Park|Shelbyville
Quel groupe chante Smells Like Teen Spirit ?|Nirvana|Pearl Jam|Oasis|Radiohead
Quel groupe chante Wonderwall ?|Oasis|Blur|Radiohead|Coldplay
Quel groupe chante Creep ?|Radiohead|Oasis|Muse|The Verve
Quel groupe chante Hotel California ?|Eagles|Toto|Fleetwood Mac|The Doors
Quel groupe chante Highway to Hell ?|AC/DC|Metallica|Guns N' Roses|Kiss
Quel groupe a fait l'album The Dark Side of the Moon ?|Pink Floyd|Genesis|The Who|Led Zeppelin
Quel duo français a fait Get Lucky ?|Daft Punk|Justice|Air|Cassius
Qui chante Like a Virgin ?|Madonna|Cyndi Lauper|Whitney Houston|Kylie Minogue
Qui chante Purple Rain ?|Prince|Michael Jackson|David Bowie|Stevie Wonder
Qui chante No Woman, No Cry ?|Bob Marley|Jimmy Cliff|Peter Tosh|Alpha Blondy
Qui chante Rolling in the Deep ?|Adele|Amy Winehouse|Duffy|Dua Lipa
Qui chante Back to Black ?|Amy Winehouse|Adele|Duffy|Lana Del Rey
Qui chante Hips Don't Lie avec Wyclef Jean ?|Shakira|Jennifer Lopez|Rihanna|Beyoncé
Qui chante La Bohème ?|Charles Aznavour|Jacques Brel|Yves Montand|Gilbert Bécaud
Qui chante Ne me quitte pas, sa propre chanson ?|Jacques Brel|Charles Aznavour|Léo Ferré|Georges Brassens
Qui chante Les Copains d'abord ?|Georges Brassens|Jacques Brel|Renaud|Georges Moustaki
Qui chante Mistral gagnant ?|Renaud|Francis Cabrel|Jean-Jacques Goldman|Alain Souchon
Qui chante Je l'aime à mourir ?|Francis Cabrel|Renaud|Michel Sardou|Laurent Voulzy
Qui chante Alexandrie Alexandra ?|Claude François|Dalida|Sheila|Johnny Hallyday
Qui chante Les Lacs du Connemara ?|Michel Sardou|Michel Fugain|Michel Delpech|Johnny Hallyday
Qui chante Allumer le feu ?|Johnny Hallyday|Eddy Mitchell|Florent Pagny|Michel Sardou
Qui chante Alors on danse ?|Stromae|Maître Gims|Orelsan|Black M
Quel rappeur a fait l'album La fête est finie ?|Orelsan|Nekfeu|Lomepal|Booba
De quelle ville vient le groupe IAM ?|Marseille|Paris|Lyon|Toulouse
Quel compositeur devient sourd et écrit la Neuvième Symphonie ?|Beethoven|Mozart|Bach|Schubert
Combien de cordes a une guitare classique ?|6|4|5|7
Combien de cordes a un violon ?|4|5|6|8`,
"Sport":`Combien de joueurs par équipe sont sur le terrain au handball ?|7|6|8|9
Combien de joueurs par équipe sont sur le terrain au basket ?|5|6|7|4
Combien de joueurs par équipe jouent au rugby à XIII ?|13|12|15|14
Combien de minutes dure un match de foot, sans prolongation ?|90|80|100|60
Combien de minutes dure un match de rugby à XV ?|80|90|70|60
Combien de points vaut un tir de loin, derrière l'arc, au basket ?|3|2|4|1
Combien de points vaut une pénalité réussie au rugby à XV ?|3|2|5|1
Comment appelle-t-on trois buts marqués par le même joueur ?|Un coup du chapeau|Un grand pont|Un triplé inversé|Un petit pont
Au tennis, comment s'appelle le score de 40 partout ?|Égalité|Avantage|Tie-break|Balle de jeu
Quel tournoi du Grand Chelem se joue sur terre battue ?|Roland-Garros|Wimbledon|L'US Open|L'Open d'Australie
Quel tournoi du Grand Chelem se joue sur gazon ?|Wimbledon|Roland-Garros|L'US Open|L'Open d'Australie
De quel pays vient Roger Federer ?|La Suisse|L'Autriche|L'Allemagne|La Suède
De quel pays vient Novak Djokovic ?|La Serbie|La Croatie|La Slovénie|Le Monténégro
Au golf, comment appelle-t-on un coup de moins que le par ?|Un birdie|Un bogey|Un eagle|Un albatros
Aux fléchettes, combien vaut le centre de la cible ?|50|100|25|60
Au bowling, comment s'appelle le fait de tout renverser au premier lancer ?|Un strike|Un spare|Un split|Un home run
Combien de quilles y a-t-il au bowling ?|10|9|12|8
Au billard américain, quelle couleur a la bille numéro 8 ?|Noire|Blanche|Rouge|Jaune
Combien d'épreuves compte le décathlon ?|10|7|8|12
Combien d'épreuves compte l'heptathlon ?|7|5|8|10
Dans quel ordre fait-on un triathlon ?|Natation, vélo, course|Vélo, natation, course|Course, natation, vélo|Natation, course, vélo
De quelles couleurs sont les cinq anneaux olympiques ?|Bleu, jaune, noir, vert, rouge|Bleu, blanc, noir, vert, rouge|Bleu, jaune, violet, vert, rouge|Orange, jaune, noir, vert, rouge
Quelle ville accueille les Jeux d'été de 2028 ?|Los Angeles|Brisbane|Madrid|Rome
Quelle ville a accueilli les Jeux d'été de 2004 ?|Athènes|Atlanta|Barcelone|Sydney
Quelle ville française a accueilli les Jeux d'hiver de 1992 ?|Albertville|Grenoble|Chamonix|Annecy
Quelle ville a accueilli les premiers Jeux d'hiver, en 1924 ?|Chamonix|Saint-Moritz|Grenoble|Innsbruck
Combien de temps y a-t-il entre deux Jeux d'été ?|4 ans|2 ans|3 ans|5 ans
Dans quel sport Teddy Riner est-il champion ?|Le judo|La lutte|La boxe|Le karaté
Dans quel sport Tony Parker a-t-il joué ?|Le basket|Le handball|Le tennis|Le volley
Dans quelle équipe de NBA Tony Parker a-t-il gagné ses titres ?|San Antonio|Chicago|Miami|Boston
Dans quelle équipe Michael Jordan a-t-il gagné ses six titres ?|Chicago|Los Angeles|Boston|Détroit
Quel nageur français gagne quatre titres aux Jeux de Paris 2024 ?|Léon Marchand|Florent Manaudou|Yannick Agnel|Alain Bernard
Dans quel sport Antoine Dupont est-il connu ?|Le rugby|Le foot|Le cyclisme|Le handball
Dans quel sport Tiger Woods est-il connu ?|Le golf|Le tennis|Le base-ball|La boxe
Dans quel sport Kelly Slater est-il connu ?|Le surf|Le skateboard|Le snowboard|La voile
Dans quel sport Tony Hawk est-il connu ?|Le skateboard|Le surf|Le BMX|Le snowboard
Dans quel sport Simone Biles est-elle connue ?|La gymnastique|La natation|Le patinage|L'athlétisme
Combien de titres de champion du monde de F1 a gagnés Michael Schumacher ?|7|5|6|4
De quelle couleur sont les Ferrari en Formule 1 ?|Rouge|Jaune|Verte|Noire
Dans quel pays se court le Grand Prix de Monza ?|L'Italie|L'Espagne|Saint-Marin|Monaco
Quel boxeur a prononcé « voler comme un papillon, piquer comme une abeille » ?|Mohamed Ali|Mike Tyson|Joe Frazier|George Foreman
Quel boxeur a mordu l'oreille d'un adversaire en 1997 ?|Mike Tyson|Mohamed Ali|Evander Holyfield|Lennox Lewis
Quel footballeur a marqué avec « la main de Dieu » ?|Diego Maradona|Pelé|Lionel Messi|Ronaldinho
À qui Zidane donne-t-il un coup de tête en finale en 2006 ?|Marco Materazzi|Fabio Cannavaro|Gennaro Gattuso|Andrea Pirlo
Qui marque deux buts en finale du Mondial 1998 ?|Zinédine Zidane|Thierry Henry|David Trezeguet|Youri Djorkaeff
Qui marque trois buts en finale du Mondial 2022 ?|Kylian Mbappé|Lionel Messi|Olivier Giroud|Ángel Di María
Qui était le sélectionneur de la France en 1998 ?|Aimé Jacquet|Didier Deschamps|Raymond Domenech|Roger Lemerre
Quel club français gagne la Ligue des champions en 1993 ?|Marseille|Paris|Monaco|Lyon
Quel club joue au stade Geoffroy-Guichard ?|Saint-Étienne|Lyon|Lens|Nantes
Quel club joue au stade Bollaert ?|Lens|Lille|Valenciennes|Reims
Quel club joue au stade de la Beaujoire ?|Nantes|Rennes|Angers|Lorient
Quelles sont les couleurs du Stade rennais ?|Rouge et noir|Rouge et blanc|Jaune et vert|Bleu et noir
De quelle ville est le club de Boca Juniors ?|Buenos Aires|Montevideo|São Paulo|Santiago
De quelle ville est le club de l'Ajax ?|Amsterdam|Rotterdam|Eindhoven|Bruges
De quelle ville est le club du Borussia, connu pour son mur jaune ?|Dortmund|Munich|Hambourg|Berlin
Dans quelle ville joue la Juventus ?|Turin|Milan|Rome|Naples
Dans quelle ville joue le Real ?|Madrid|Barcelone|Séville|Bilbao
Comment s'appelle le chant et la danse des rugbymen néo-zélandais ?|Le haka|Le hula|Le kilikili|Le maori
Comment surnomme-t-on l'équipe de rugby d'Afrique du Sud ?|Les Springboks|Les Wallabies|Les All Blacks|Les Pumas
Comment surnomme-t-on l'équipe de rugby d'Australie ?|Les Wallabies|Les Springboks|Les Eagles|Les Pumas
Quelle course à la voile part des Sables-d'Olonne tous les quatre ans ?|Le Vendée Globe|La Route du Rhum|Le Fastnet|La Solitaire du Figaro
De quelle ville part la Route du Rhum ?|Saint-Malo|Brest|Lorient|Le Havre`,
"À manger et à boire":`De quelle région vient le reblochon ?|La Savoie|La Normandie|L'Auvergne|La Corse
De quelle région vient la choucroute, en France ?|L'Alsace|La Bretagne|La Bourgogne|La Provence
De quelle ville vient la bouillabaisse ?|Marseille|Nice|Toulon|Sète
De quelle région vient le cassoulet ?|L'Occitanie|L'Alsace|La Normandie|Le Pays basque
Avec quel légume fait-on le tzatziki ?|Le concombre|La courgette|L'aubergine|Le fenouil
Avec quel légume fait-on la moussaka ?|L'aubergine|Le poivron|Le navet|La courge
Avec quel légume fait-on le bortsch ?|La betterave|Le chou rouge|La tomate|La carotte
Quel ingrédient donne la couleur noire à certaines pâtes ?|L'encre de seiche|Le réglisse|Les olives|Le café
Avec quoi fait-on la polenta ?|Du maïs|Du blé|Du riz|Des pommes de terre
Avec quoi fait-on le boulgour ?|Du blé|Du riz|Du maïs|Du sarrasin
Avec quelle farine fait-on les galettes bretonnes ?|Le sarrasin|Le froment|Le seigle|L'épeautre
Quel fromage met-on dans un tiramisu ?|Le mascarpone|La ricotta|La mozzarella|Le gorgonzola
De quel pays vient le tiramisu ?|L'Italie|L'Espagne|La Grèce|Le Portugal
Quel fromage est utilisé pour la vraie carbonara ?|Le pecorino|Le comté|La mozzarella|Le mascarpone
Qu'y a-t-il dans le pesto genovese ?|Du basilic et des pignons|Du persil et des noix|De la menthe et des amandes|De l'origan et des pistaches
De quel pays vient le gouda ?|Les Pays-Bas|La Belgique|L'Allemagne|Le Danemark
De quel pays vient le gruyère, à l'origine ?|La Suisse|La France|L'Italie|L'Autriche
Quel fromage français a une ligne noire au milieu ?|Le morbier|Le comté|Le beaufort|Le cantal
De quel animal vient le lait de la vraie mozzarella di bufala ?|La bufflonne|La vache|La chèvre|La brebis
De quel pays vient le goulash ?|La Hongrie|La Pologne|L'Autriche|La Roumanie
De quel pays vient le pho ?|Le Vietnam|La Thaïlande|Le Japon|La Chine
De quel pays vient le pad thaï ?|La Thaïlande|Le Vietnam|Le Laos|L'Indonésie
Le ceviche est le plat national de quel pays ?|Le Pérou|L'Argentine|Le Mexique|Cuba
De quel pays vient la feijoada, aux haricots noirs ?|Le Brésil|L'Argentine|Le Mexique|La Colombie
De quel pays viennent les pastéis de nata ?|Le Portugal|L'Espagne|Le Brésil|L'Italie
De quelle région d'Espagne vient la paella ?|Valence|L'Andalousie|La Galice|La Catalogne
Quels ingrédients faut-il pour une tortilla espagnole ?|Œufs et pommes de terre|Maïs et bœuf|Farine et fromage|Riz et œufs
Qu'est-ce que le wasabi ?|Une plante au goût fort|Une algue|Un piment|Une moutarde verte
Quelle algue entoure les makis ?|Le nori|Le wakamé|Le kombu|La spiruline
Qu'est-ce que le miso ?|Une pâte de soja fermenté|Un bouillon de poisson|Une sauce au sésame|Un vinaigre de riz
Quel alcool met-on dans une margarita ?|De la tequila|Du rhum|Du gin|De la vodka
Quel alcool met-on dans une piña colada ?|Du rhum|De la vodka|De la tequila|Du gin
Quel alcool met-on dans un Moscow mule ?|De la vodka|Du gin|Du rhum|Du whisky
Quel alcool met-on dans une caïpirinha ?|De la cachaça|De la tequila|De la vodka|Du pisco
Quelle baie parfume le gin ?|Le genièvre|Le cassis|Le sureau|La myrtille
Avec quel fruit fait-on le calvados ?|La pomme|L'abricot|Le raisin|La prune
Que mélange-t-on à la crème de cassis pour faire un kir ?|Du vin blanc|Du vin rouge|De la bière|Du cidre
Que mélange-t-on à la crème de cassis pour faire un kir royal ?|Du champagne|Du vin rouge|Du cognac|Du rosé
Quel amer orange met-on dans le Spritz le plus connu ?|L'Aperol|Le Fernet-Branca|La Suze|Le Cynar
Dans quel pays a été créée la bière Guinness ?|L'Irlande|L'Écosse|L'Angleterre|La Belgique
Quelle céréale est la base de la plupart des bières ?|L'orge|Le maïs|L'avoine|Le seigle
Quelle plante donne l'amertume à la bière ?|Le houblon|L'orge|Le genièvre|La gentiane
Quel vin vient de la région de Reims ?|Le champagne|Le muscadet|Le sancerre|Le chablis
Près de quelle ville produit-on le muscadet ?|Nantes|Bordeaux|Dijon|Reims
Dans quelle région produit-on le beaujolais ?|Près de Lyon|Près de Bordeaux|En Alsace|En Provence
Quel est le fruit du palmier-dattier ?|La datte|La figue|La noix de coco|Le litchi
Le pruneau est fait avec quel fruit ?|La prune|L'abricot|La cerise|La figue
Quelle épice jaune colore le curry ?|Le curcuma|Le safran|Le gingembre|La moutarde
De quelle plante vient la vanille ?|Une orchidée|Un cactus|Un palmier|Une fougère
De quel arbre vient le chocolat ?|Le cacaoyer|Le caféier|Le cocotier|Le noisetier
Quel dessert est fait de choux au caramel empilés ?|La pièce montée, ou croquembouche|Le saint-honoré|Le paris-brest|La religieuse
Quel dessert a la forme d'une roue de vélo ?|Le paris-brest|L'éclair|Le baba|Le fraisier`,
"Anglais et espagnol":`En anglais, que veut dire « currently » ?|Actuellement|Couramment|Rapidement|Récemment
En anglais, que veut dire « to attend a meeting » ?|Assister à une réunion|Attendre une réunion|Annuler une réunion|Organiser une réunion
En anglais, que veut dire « deception » ?|Tromperie|Déception|Dépression|Réception
En anglais, que veut dire « journey » ?|Voyage|Journée|Journal|Jour férié
En anglais, que veut dire « lecture » ?|Cours magistral|Lecture|Lettre|Électorat
En anglais, que veut dire « coin » ?|Pièce de monnaie|Coin de rue|Coing|Canard
En anglais, que veut dire « college » ?|Établissement d'études supérieures|Collège|Collègue|Collage
En anglais, que veut dire « to rest » ?|Se reposer|Rester|Résister|Restituer
En anglais, que veut dire « chance » ?|Occasion ou probabilité|Chance|Changement|Malchance
En anglais, que veut dire « raisin » ?|Raisin sec|Raisin frais|Résine|Raison
En anglais, que veut dire « grape » ?|Raisin|Grappe|Grippe|Prune
En anglais, que veut dire « pain » ?|Douleur|Pain|Peine de prison|Pin
En anglais, que veut dire « location » ?|Emplacement|Location|Logement|Voyage
En anglais, que veut dire « comprehensive » ?|Complet|Compréhensif|Compréhensible|Compliqué
En anglais, que veut dire « jaw » ?|Mâchoire|Jambe|Joue|Menton
En anglais, qu'est-ce qu'un « badger » ?|Un blaireau|Un insigne|Un castor|Un bourdon
En anglais, qu'est-ce qu'un « owl » ?|Un hibou|Un aigle|Un lapin|Un loup
En anglais, qu'est-ce qu'un « ladybug » ?|Une coccinelle|Une libellule|Une fourmi|Une abeille reine
En anglais, qu'est-ce qu'un « wardrobe » ?|Une armoire|Une robe|Un garde du corps|Un peignoir
En anglais, qu'est-ce qu'une « broom » ?|Un balai|Une broche|Une chambre|Une brosse
En anglais, que veut dire « it's raining cats and dogs » ?|Il pleut des cordes|C'est le bazar|Ils se disputent|C'est la fourrière
En anglais, que veut dire « a piece of cake » ?|C'est très facile|C'est très bon|C'est cher|C'est ton tour
En anglais, que veut dire « break a leg » ?|Bonne chance|Casse-toi|Fais attention|Cours plus vite
En anglais, que veut dire « to spill the beans » ?|Révéler un secret|Cuisiner mal|Perdre de l'argent|Renverser son verre
En anglais, que veut dire « once in a blue moon » ?|Très rarement|Toutes les nuits|Quand on est triste|Une fois par mois
En anglais, que veut dire « to ghost someone » ?|Ne plus répondre à quelqu'un|Faire peur à quelqu'un|Suivre quelqu'un|Imiter quelqu'un
En anglais des affaires, que veut dire « deadline » ?|Date limite|Ligne morte|Fin de contrat|Appel raté
En anglais des affaires, que veut dire « invoice » ?|Facture|Invitation|Voix off|Devis
En anglais des affaires, que veut dire « supplier » ?|Fournisseur|Supplément|Client|Stagiaire
En anglais des affaires, que veut dire « turnover » pour une entreprise britannique ?|Chiffre d'affaires|Bénéfice|Dette|Virage
En anglais des affaires, que veut dire « freight » ?|Fret, marchandises transportées|Peur|Frais bancaires|Congélateur
En espagnol, que veut dire « embarazada » ?|Enceinte|Embarrassée|Embrassée|Embauchée
En espagnol, que veut dire « largo » ?|Long|Large|Lent|Lourd
En espagnol, que veut dire « entender » ?|Comprendre|Entendre|Attendre|Étendre
En espagnol, que veut dire « subir » ?|Monter|Subir|Descendre|Sortir
En espagnol, que veut dire « vaso » ?|Verre|Vase|Vaisselle|Vache
En espagnol, que veut dire « criado » ?|Domestique|Cri|Criminel|Créateur
En espagnol, que veut dire « contestar » ?|Répondre|Contester|Raconter|Compter
En espagnol, que veut dire « carta », dans « escribir una carta » ?|Lettre|Carte bancaire|Carton|Addition
En espagnol, que veut dire « exquisito » ?|Délicieux|Exigeant|Bizarre|Étroit
En espagnol, que veut dire « mancha » ?|Tache|Manche|Manque|Marche
En espagnol, que veut dire « huevo » ?|Œuf|Os|Heure|Jeudi
En espagnol, que veut dire « queso » ?|Fromage|Question|Viande|Gâteau
En espagnol, que veut dire « murciélago » ?|Chauve-souris|Écureuil|Marteau|Hérisson
En espagnol, que veut dire « mariposa » ?|Papillon|Mariage|Marée|Coccinelle
En espagnol, que veut dire « tiburón » ?|Requin|Tambour|Tabouret|Ouragan
En espagnol, que veut dire « cinturón » ?|Ceinture|Cintre|Cinquantaine|Centaure
En espagnol, que veut dire « almohada » ?|Oreiller|Amande|Couverture|Armoire
En espagnol, que veut dire « ayer » ?|Hier|Demain|Ailleurs|Aider
En espagnol, que veut dire « la cuenta, por favor » ?|L'addition, s'il vous plaît|Racontez-moi, s'il vous plaît|La cuillère, s'il vous plaît|Le menu, s'il vous plaît
En espagnol, que veut dire « tener ganas de » ?|Avoir envie de|Gagner|Avoir des gants|Avoir peur de
En espagnol, que veut dire « tomar el pelo » ?|Faire marcher quelqu'un, se moquer de lui|Se couper les cheveux|Prendre une photo|Se mettre en colère
En espagnol, que veut dire « ser pan comido » ?|Être très facile|Avoir faim|Être fauché|Être en retard
En espagnol, que veut dire « echar de menos » ?|Manquer, avoir la nostalgie de|Jeter à la poubelle|Payer moins|Partir plus tôt
En espagnol des affaires, que veut dire « factura » ?|Facture|Facteur|Usine|Fracture
En espagnol des affaires, que veut dire « empresa » ?|Entreprise|Emprise|Empreinte|Emprunt
En espagnol des affaires, que veut dire « aduana » ?|Douane|Adulte|Avion|Taxe foncière
Quel mot espagnol veut dire « cependant » ?|Sin embargo|Mientras|Además|Aunque`};
for(const c in QPLUS)QUIZ[c].push(...QPLUS[c].split('\n').map(l=>l.split('|')));
