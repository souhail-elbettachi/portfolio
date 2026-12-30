// All the text of the site lives here, in English and French.
export const LINKS = {
  email: 'selbettachi446@gmail.com',
  outlook: 'souhailelbettachi@outlook.com',
  phone: '+212 701 413 076',
  site: 'https://souhail-elbettachi.vercel.app',
  github: 'https://github.com/souhail-elbettachi',
  linkedin: 'https://www.linkedin.com/in/el-bettachi-souhail-0a3550253/',
  // Free key from web3forms.com. With a key the form sends directly; without one it opens the visitor's mail app.
  formKey: 'f01b30a5-c7dd-4170-8871-905853efa1f7',
  cv: {
    en: [['/cv/souhail-el-bettachi-backend-en.pdf', 'CV in English'], ['/cv/souhail-el-bettachi-data-ai.pdf', 'Data and AI CV (French)']],
    fr: [['/cv/souhail-el-bettachi-data-ai.pdf', 'CV Data et IA'], ['/cv/souhail-el-bettachi-genie-logiciel.pdf', 'CV Génie logiciel']]
  }
};
const gh = r => `https://github.com/souhail-elbettachi/${r}`;

export const UI = {
  en: {
    title: 'Souhail El Bettachi, Data and AI portfolio',
    nav: { journey: 'Journey', projects: 'Projects', skills: 'Skills', faq: 'Questions', contact: 'Contact' },
    skip: 'Skip to content', theme: 'Switch between blue and white', menu: 'Menu',
    status: 'Available now for a six-month end-of-studies internship (PFE)',
    lead: 'I’m in the second year of a Master’s in Big Data and AI at Ibn Tofail University in Kénitra. I mostly work in Python, on projects around document search, intelligent agents and real-time data.',
    see: 'See the projects', write: 'Write to me', aboutT: 'Who I am',
    about: ['I like building the whole path: data arriving live, storage that holds, a model that is measured, and an app someone can use.', 'I want an internship where that whole path matters, in data, AI or software.'],
    photo: 'Souhail El Bettachi', certT: 'Certificates',
    journeyT: 'Studies and work', journeyP: 'Software development first, then mathematics and computer science, now big data. Work placements along the way.',
    all: 'Everything', edu: 'Studies', exp: 'Work',
    projectsT: 'Projects', projectsP: 'Pick one, or scroll and watch the tiles rebuild into each system.',
    mine: 'My part', open: 'See how it works', demo: 'Watch the demo', demoNote: 'Real recording of the app, no sound. The interface is in French.', code: 'Code on GitHub', steps: 'How it works', limits: 'Known limits', close: 'Close', shot: 'Screenshot of',
    moreT: 'More on GitHub',
    skillsT: 'Skills, and where I used them', skillsP: 'Pick a skill to see the work behind it.',
    used: 'Used in', also: 'Also studied and used: C, C++, Oracle, SQL Server, Linux, UML and Merise.',
    faqT: 'Questions recruiters ask',
    contactT: 'Write to me', contactP: 'An internship, a project, or a question about something you saw here.',
    star: 'سهيل, Suhail, is the Arabic name of Canopus, the second-brightest star in the night sky and an old guide for desert travellers.',
    copy: 'Copy', copied: 'Copied', name: 'Your name', mail: 'Your email', msg: 'Message', send: 'Send the message', sendWa: 'Send on WhatsApp', opened: 'Your mail app should open with the message ready. If it does not, copy the message and write to', sending: 'Sending…', wa: 'Phone and WhatsApp',
    sent: 'Message sent. Souhail will reply to', fail: 'The message could not be sent. Your text is still here. Copy it and write to', copyMsg: 'Copy the message', needMsg: 'Write a message first.', needMail: 'Enter a valid email so Souhail can reply.',
    foot: 'Designed and built around one idea: small tiles that work together.', top: 'Back to top',
    langs: 'Arabic (native), French (fluent), English (B2)', langT: 'Spoken languages',
    chat: { open: 'Ask Najm', title: 'Najm', sub: 'Searches this site with BM25, the keyword method in DocuSearch AI. No generated answers.', hi: 'Hi, I’m Najm. Ask me about Souhail’s projects, skills or internship.', ph: 'Kafka, dates, cities…', send: 'Ask', go: 'Show me', miss: 'I found nothing about that here. Try one of these, or write to Souhail:', matched: 'Matched',
      starters: ['Who is Souhail?', 'His best project?', 'When is he available?', 'What did he do with Kafka?'] },
    say: { short: 'Ask me anything', hero: 'Hi! I’m Najm. Click me to ask anything.', journey: 'This is the road he took to get here.', projects: 'Watch the tiles. They build each project.', skills: 'Pick a skill, I’ll show you the proof.', faq: 'Not in the list? Ask me.', contact: 'These tiles spell his name in Arabic.' }
  },
  fr: {
    title: 'Souhail El Bettachi, portfolio Data et IA',
    nav: { journey: 'Parcours', projects: 'Projets', skills: 'Compétences', faq: 'Questions', contact: 'Contact' },
    skip: 'Aller au contenu', theme: 'Passer du bleu au blanc', menu: 'Menu',
    status: 'Disponible maintenant pour un stage PFE de six mois',
    lead: 'Je suis en deuxième année de Master Big Data et IA à l’Université Ibn Tofail de Kénitra. Je travaille surtout en Python, sur des projets de recherche documentaire, d’agents intelligents et de données en temps réel.',
    see: 'Voir les projets', write: 'M’écrire', aboutT: 'Qui je suis',
    about: ['J’aime construire toute la chaîne : des données qui arrivent en direct, un stockage qui tient, un modèle que l’on mesure, et une application que l’on utilise.', 'Je cherche un stage où toute cette chaîne compte, en data, en IA ou en développement.'],
    photo: 'Souhail El Bettachi', certT: 'Certifications',
    journeyT: 'Études et expériences', journeyP: 'D’abord le développement, puis les mathématiques et l’informatique, maintenant le big data. Avec des expériences en entreprise en chemin.',
    all: 'Tout', edu: 'Études', exp: 'Expériences',
    projectsT: 'Projets', projectsP: 'Choisissez-en un, ou faites défiler : les carreaux forment chaque système.',
    mine: 'Ma partie', open: 'Voir le fonctionnement', demo: 'Voir la démo', demoNote: 'Enregistrement réel de l’application, sans son.', code: 'Code sur GitHub', steps: 'Fonctionnement', limits: 'Limites connues', close: 'Fermer', shot: 'Capture d’écran de',
    moreT: 'Aussi sur GitHub',
    skillsT: 'Compétences, et où je les ai utilisées', skillsP: 'Choisissez une compétence pour voir le travail derrière.',
    used: 'Utilisé dans', also: 'Aussi étudiés et pratiqués : C, C++, Oracle, SQL Server, Linux, UML et Merise.',
    faqT: 'Les questions des recruteurs',
    contactT: 'Écrivez-moi', contactP: 'Un stage, un projet, ou une question sur ce que vous avez vu ici.',
    star: 'سهيل, Souhaïl, est le nom arabe de Canopus, la deuxième étoile la plus brillante du ciel et un ancien repère des voyageurs du désert.',
    copy: 'Copier', copied: 'Copié', name: 'Votre nom', mail: 'Votre email', msg: 'Message', send: 'Envoyer le message', sendWa: 'Envoyer sur WhatsApp', opened: 'Votre messagerie devrait s’ouvrir avec le message prêt. Sinon, copiez le message et écrivez à', sending: 'Envoi…', wa: 'Téléphone et WhatsApp',
    sent: 'Message envoyé. Souhail répondra à', fail: 'Le message n’a pas pu être envoyé. Votre texte est toujours là. Copiez-le et écrivez à', copyMsg: 'Copier le message', needMsg: 'Écrivez d’abord un message.', needMail: 'Entrez un email valide pour que Souhail puisse répondre.',
    foot: 'Conçu autour d’une idée : de petits carreaux qui travaillent ensemble.', top: 'Haut de page',
    langs: 'Arabe (langue maternelle), français (courant), anglais (B2)', langT: 'Langues parlées',
    chat: { open: 'Demander à Najm', title: 'Najm', sub: 'Cherche dans ce site avec BM25, la méthode par mots-clés de DocuSearch AI. Aucune réponse générée.', hi: 'Bonjour, je suis Najm. Posez-moi une question sur les projets, les compétences ou le stage de Souhail.', ph: 'Kafka, dates, villes…', send: 'Demander', go: 'Me montrer', miss: 'Je n’ai rien trouvé à ce sujet ici. Essayez une de ces questions, ou écrivez à Souhail :', matched: 'Mots trouvés',
      starters: ['Qui est Souhail ?', 'Son meilleur projet ?', 'Quand est-il disponible ?', 'Qu’a-t-il fait avec Kafka ?'] },
    say: { short: 'Une question ?', hero: 'Bonjour ! Je suis Najm. Cliquez pour me questionner.', journey: 'Voici le chemin qui l’a mené ici.', projects: 'Regardez les carreaux : ils forment chaque projet.', skills: 'Choisissez une compétence, je montre la preuve.', faq: 'Pas dans la liste ? Demandez-moi.', contact: 'Ces carreaux écrivent son prénom en arabe.' }
  }
};

export const JOURNEY = [
  { k: 'edu', when: { en: '2025 to 2027', fr: '2025 à 2027' }, t: { en: 'Master’s in Big Data and Artificial Intelligence', fr: 'Master Big Data et Intelligence Artificielle' }, at: { en: 'Ibn Tofail University, Kénitra', fr: 'Université Ibn Tofail, Kénitra' }, d: { en: 'Machine learning, deep learning, multi-agent systems, NoSQL, distributed storage and streaming. Second year in progress.', fr: 'Machine learning, deep learning, systèmes multi-agents, NoSQL, stockage distribué et streaming. Deuxième année en cours.' } },
  { k: 'exp', when: { en: 'July to October 2025', fr: 'Juillet à octobre 2025' }, t: { en: 'IT Solutions Developer', fr: 'Développeur Solutions Informatiques' }, at: { en: 'GLCAR, Khémisset', fr: 'GLCAR, Khémisset' }, d: { en: 'Developed and extended the GL System tracking platforms, integrated data from GPS trackers (Coban 303, 306, 311) and handled technical support.', fr: 'Développement et évolution des plateformes de géolocalisation GL System, intégration des données de traceurs GPS (Coban 303, 306, 311) et support technique.' } },
  { k: 'edu', when: { en: '2022 to 2025', fr: '2022 à 2025' }, t: { en: 'Bachelor’s in Mathematics and Computer Science', fr: 'Licence Mathématiques et Informatique (SMI)' }, at: { en: 'Ibn Tofail University, Kénitra', fr: 'Université Ibn Tofail, Kénitra' }, d: { en: 'Mathematics, algorithms, programming and databases.', fr: 'Mathématiques, algorithmique, programmation et bases de données.' } },
  { k: 'exp', when: { en: 'July to August 2024', fr: 'Juillet à août 2024' }, t: { en: 'Web development intern', fr: 'Stagiaire développement web' }, at: { en: 'Ibn Tofail University, Linguistics Department', fr: 'Université Ibn Tofail, département de linguistique' }, d: { en: 'Built a web application to manage PhD students with PHP, Laravel and MySQL: needs analysis, database design, files and archiving.', fr: 'Développement d’une application de gestion des doctorants avec PHP, Laravel et MySQL : analyse des besoins, base de données, dossiers et archivage.' } },
  { k: 'edu', when: { en: '2022 to 2024', fr: '2022 à 2024' }, t: { en: 'BTS in Information Systems Development', fr: 'BTS Développement des Systèmes Informatiques' }, at: { en: 'Lycée Technique Ibn Sina', fr: 'Lycée Technique Ibn Sina' }, d: { en: 'Two years of applied software development, database design and web programming.', fr: 'Deux ans de développement logiciel appliqué, de conception de bases de données et de programmation web.' } },
  { k: 'exp', when: { en: 'June to July 2023', fr: 'Juin à juillet 2023' }, t: { en: 'IT support intern', fr: 'Stagiaire support informatique' }, at: { en: 'HITECH-INFO, Khémisset', fr: 'HITECH-INFO, Khémisset' }, d: { en: 'Hardware maintenance, fault diagnosis and a PrestaShop store.', fr: 'Maintenance, diagnostic de pannes et travail avec PrestaShop.' } }
];

export const PROJECTS = [
  { id: 'docusearch', name: 'DocuSearch AI', repo: gh('docusearch-ai'), img: 'img/docusearch.webp', tags: ['Python', 'Streamlit', 'MongoDB', 'Embeddings', 'BM25'],
    one: { en: 'A search engine for PDF and text files that understands both the exact words and the meaning of a question.', fr: 'Un moteur de recherche dans des PDF et des textes, qui comprend les mots exacts et le sens d’une question.' },
    video: 'docusearch', short: { en: '0.91 search quality score', fr: '0,91 en qualité de recherche' },
    num: ['0.91', { en: 'nDCG@10 for hybrid search, against 0.82 for BM25 alone, on 42 labelled queries', fr: 'de nDCG@10 pour la recherche hybride, contre 0,82 pour BM25 seul, sur 42 requêtes annotées' }],
    mine: { en: 'The AI module, the hybrid search engine and its evaluation, in a team of four.', fr: 'Le module IA, le moteur de recherche hybride et son évaluation, dans une équipe de quatre.' },
    steps: { en: [['Read', 'PDF and TXT files are read page by page and cut into passages.'], ['Index', 'Each passage gets keywords, a summary and an embedding, all computed locally.'], ['Search', 'BM25 and semantic search run side by side.'], ['Fuse', 'Reciprocal rank fusion merges both rankings, with weights that adapt to the query.'], ['Check', 'Every result opens on its original PDF page.']], fr: [['Lire', 'Les PDF et TXT sont lus page par page et découpés en passages.'], ['Indexer', 'Chaque passage reçoit des mots-clés, un résumé et un embedding, calculés en local.'], ['Chercher', 'BM25 et la recherche sémantique tournent côte à côte.'], ['Fusionner', 'Une fusion par rangs combine les deux classements, avec des poids adaptés à la requête.'], ['Vérifier', 'Chaque résultat s’ouvre sur la page du PDF d’origine.']] },
    lim: { en: 'The test set is small (42 queries), so gaps between close methods are not significant.', fr: 'Le jeu d’évaluation est petit (42 requêtes) : les écarts entre méthodes proches ne sont pas significatifs.' } },
  { id: 'recrutement', name: { en: 'Agents that hire together', fr: 'Des agents qui recrutent ensemble' }, repo: gh('projet_sma_recrutement'), img: 'img/recrutement.webp', tags: ['Python', 'SPADE', 'Streamlit', 'Multi-agent'],
    one: { en: 'Five agents score candidates, argue, negotiate and vote. The recruiter keeps the final word.', fr: 'Cinq agents évaluent des candidats, argumentent, négocient et votent. Le recruteur garde le dernier mot.' },
    video: 'recrutement', short: { en: 'Unanimous in 2 rounds', fr: 'Unanimes en 2 tours' },
    num: [{ en: '2 rounds', fr: '2 tours' }, { en: 'to a unanimous choice in the demo. Without negotiating, the vote would have picked someone else.', fr: 'pour un choix unanime dans la démo. Sans négociation, le vote aurait retenu quelqu’un d’autre.' }],
    mine: { en: 'Built by two of us, from the protocol to the interface.', fr: 'Réalisé à deux, du protocole à l’interface.' },
    steps: { en: [['Score', 'Technical, experience, education and soft-skill agents each rate the candidates alone.'], ['Propose', 'In up to three rounds, each agent puts forward a candidate.'], ['Argue', 'Agents raise reservations. A reservation that is heard lowers an opinion.'], ['Agree', 'The session stops as soon as all four accept the same person.'], ['Vote', 'Without agreement they vote, and the recruiter decides.']], fr: [['Évaluer', 'Les agents technique, expérience, formation et comportement notent chacun les candidats.'], ['Proposer', 'En trois tours au plus, chaque agent propose un candidat.'], ['Argumenter', 'Les agents émettent des réserves. Une réserve entendue fait baisser l’opinion.'], ['S’accorder', 'La session s’arrête dès que les quatre acceptent la même personne.'], ['Voter', 'Sans accord, ils votent, et le recruteur décide.']] },
    lim: { en: 'It runs on fictional candidates, and CVs are not read automatically.', fr: 'Il fonctionne sur des candidats fictifs, et les CV ne sont pas lus automatiquement.' } },
  { id: 'nutrivision', name: 'NutriVision', repo: gh('NutriVision-Multi-Detect'), img: 'img/nutrivision.webp', tags: ['YOLOv8', 'Flask', 'SQLAlchemy', 'Python'],
    one: { en: 'Take a photo of a meal. It names the foods, estimates the calories and warns about your allergies.', fr: 'Prenez un repas en photo. Il nomme les aliments, estime les calories et prévient selon vos allergies.' },
    video: 'nutrivision', short: { en: '43 foods recognised', fr: '43 aliments reconnus' },
    num: ['43', { en: 'foods recognised, several at a time in one photo', fr: 'aliments reconnus, plusieurs à la fois sur une photo' }],
    mine: { en: 'Everything. This one is a personal project.', fr: 'Tout. C’est un projet personnel.' },
    steps: { en: [['Profile', 'You enter your age, size, allergies and conditions.'], ['Detect', 'YOLOv8 finds the foods and counts them.'], ['Look up', 'Each food is matched to its nutrition values.'], ['Warn', 'The meal is compared with your profile to raise alerts.']], fr: [['Profil', 'Vous indiquez âge, taille, allergies et maladies.'], ['Détecter', 'YOLOv8 trouve les aliments et les compte.'], ['Relier', 'Chaque aliment est relié à ses valeurs nutritionnelles.'], ['Alerter', 'Le repas est comparé au profil pour lever des alertes.']] },
    lim: { en: 'Every item counts as 100 g, since portions are not measured, and detection makes mistakes. It does not replace reading labels.', fr: 'Chaque aliment compte pour 100 g, car les portions ne sont pas mesurées, et la détection se trompe parfois. Il ne remplace pas la lecture des étiquettes.' } },
  { id: 'kafka', name: { en: 'Web logs, live', fr: 'Des logs web en direct' }, repo: gh('streaming-logs-kafka'), img: 'img/kafka.webp', tags: ['Java 17', 'Kafka Streams', 'Spring Boot', 'Docker'],
    one: { en: 'Two engines read the same Kafka stream from a real shop site: one uses Kafka Streams, the other hand-written Java concurrency. Both must find the same numbers.', fr: 'Deux moteurs lisent le même flux Kafka d’un vrai site marchand : l’un avec Kafka Streams, l’autre avec une concurrence Java écrite à la main. Les deux doivent trouver les mêmes chiffres.' },
    short: { en: '4x faster on 8 threads', fr: '4x plus vite sur 8 threads' },
    num: ['4x', { en: 'faster counting with 8 threads than with one, up to 1.94 million log lines per second', fr: 'plus rapide avec 8 threads qu’avec un seul, jusqu’à 1,94 million de lignes de logs par seconde' }],
    mine: { en: 'Checking that both engines agree, the benchmark and the report, in a team of six.', fr: 'La vérification des deux moteurs, le benchmark et le rapport, dans une équipe de six.' },
    steps: { en: [['Shop', 'A Spring Boot store writes a real Tomcat access log.'], ['Collect', 'A Java collector follows the file and sends every line to Kafka.'], ['Stream', 'Three brokers and eight partitions carry the web-logs topic.'], ['Count twice', 'Kafka Streams and a manual thread pool count requests and 5xx errors.'], ['Alert', 'A live console compares both and raises the alarm when errors pass 10%.']], fr: [['Boutique', 'Un site Spring Boot écrit un vrai journal d’accès Tomcat.'], ['Collecte', 'Un collecteur Java suit le fichier et envoie chaque ligne à Kafka.'], ['Flux', 'Trois brokers et huit partitions portent le topic web-logs.'], ['Double calcul', 'Kafka Streams et un pool de threads manuel comptent requêtes et erreurs 5xx.'], ['Alerte', 'Une console compare les deux en direct et déclenche l’alarme au-delà de 10 % d’erreurs.']] },
    lim: { en: 'The speed test runs in memory on 62,811 log lines, to compare ways of counting. It does not measure the two full Kafka engines.', fr: 'Le test de vitesse tourne en mémoire sur 62 811 lignes de logs, pour comparer des façons de compter. Il ne mesure pas les deux moteurs Kafka complets.' } },
  { id: 'air', name: { en: 'Air quality, six hours ahead', fr: 'La qualité de l’air, six heures à l’avance' }, repo: gh('air-quality-sma-gnn'), img: 'img/air.webp', tags: ['PyTorch', 'GNN', 'LSTM', 'JADE', 'Streamlit'],
    one: { en: 'Twelve Beijing stations become agents that share readings, ask their neighbours for help and forecast the PM2.5 class.', fr: 'Douze stations de Pékin deviennent des agents qui partagent leurs mesures, demandent de l’aide à leurs voisines et prévoient la classe de PM2.5.' },
    short: { en: '89% of sensor faults caught', fr: '89 % des pannes détectées' },
    num: ['89%', { en: 'of injected sensor faults detected when agents cooperate, against 59% alone', fr: 'des pannes de capteurs injectées sont détectées quand les agents coopèrent, contre 59 % seuls' }],
    mine: { en: 'Data preparation and the station graph, in a team of four.', fr: 'La préparation des données et le graphe des stations, dans une équipe de quatre.' },
    steps: { en: [['Clean', 'Hourly readings are cleaned and split in time order.'], ['Connect', 'The twelve stations become a graph.'], ['Learn', 'Gradient boosting, LSTM, federated LSTM and a graph network are compared.'], ['Cooperate', 'Uncertain stations ask neighbours and weigh their votes.'], ['Replay', 'A dashboard replays the test data hour by hour.']], fr: [['Nettoyer', 'Les mesures horaires sont nettoyées et découpées dans l’ordre du temps.'], ['Relier', 'Les douze stations deviennent un graphe.'], ['Apprendre', 'Gradient boosting, LSTM, LSTM fédéré et réseau de graphe sont comparés.'], ['Coopérer', 'Une station incertaine interroge ses voisines et pondère leurs votes.'], ['Rejouer', 'Un tableau de bord rejoue les données de test heure par heure.']] },
    lim: { en: 'Forecasting stays hard: the final ensemble reaches 0.535 macro F1, against 0.491 for simple persistence.', fr: 'La prévision reste difficile : l’ensemble final atteint 0,535 de F1 macro, contre 0,491 pour la simple persistance.' } },
  { id: 'hdfs', name: { en: 'Balancing a Hadoop cluster', fr: 'Équilibrer un cluster Hadoop' }, repo: gh('hdfs-placement-optimization'), img: 'img/hdfs.webp', tags: ['Python', 'Hadoop', 'Genetic algorithm', 'PSO'],
    one: { en: 'A genetic algorithm and a particle swarm look for a better home for every HDFS block.', fr: 'Un algorithme génétique et un essaim particulaire cherchent une meilleure place pour chaque bloc HDFS.' },
    short: { en: 'Balance from 0.39 to 0.96', fr: 'Équilibre de 0,39 à 0,96' },
    num: ['0.96', { en: 'Jain fairness index with the genetic algorithm, from 0.39 at the start, in a 2,000-block simulation', fr: 'd’indice de Jain avec l’algorithme génétique, contre 0,39 au départ, dans une simulation de 2 000 blocs' }],
    mine: { en: 'The genetic algorithm: chromosome, fitness, selection, crossover and mutation, in a team of three.', fr: 'L’algorithme génétique : chromosome, fitness, sélection, croisement et mutation, dans une équipe de trois.' },
    steps: { en: [['Encode', 'A solution lists which nodes hold each block’s replicas.'], ['Score', 'Balance, data locality and migration cost make the fitness.'], ['Evolve', 'Selection, crossover and mutation improve the placements.'], ['Compare', 'Results are set against the starting placement and a swarm method.']], fr: [['Encoder', 'Une solution indique quels nœuds portent les répliques de chaque bloc.'], ['Noter', 'Équilibre, localité et coût de migration composent la fitness.'], ['Évoluer', 'Sélection, croisement et mutation améliorent les placements.'], ['Comparer', 'Les résultats sont comparés au placement de départ et à un essaim.']] },
    lim: { en: 'Simulation only. The swarm balances better (0.99) and faster; the genetic algorithm respects capacity better, and neither removes every overflow.', fr: 'En simulation seulement. L’essaim équilibre mieux (0,99) et plus vite ; l’algorithme génétique respecte mieux les capacités, et aucun ne supprime tous les dépassements.' } },
  { id: 'portfolio', name: { en: 'This portfolio', fr: 'Ce portfolio' }, repo: gh('portfolio'), img: 'img/share.jpg', tags: ['JavaScript', 'Three.js', 'BM25', 'Vercel'],
    one: { en: 'Up to 1,500 small 3D tiles, inspired by Moroccan zellige, rebuild themselves into each project as you scroll.', fr: 'Jusqu’à 1 500 petits carreaux 3D, inspirés du zellige marocain, se réorganisent pour former chaque projet pendant le défilement.' },
    short: { en: 'The site you are reading', fr: 'Le site que vous lisez' },
    num: ['1,500', { en: 'tiles moving together on a computer, 700 on a phone, in about 300 KB and without any framework', fr: 'carreaux qui bougent ensemble sur ordinateur, 700 sur téléphone, dans environ 300 Ko et sans framework' }],
    mine: { en: 'A personal project: the idea, the content and the choices.', fr: 'Un projet personnel : l’idée, le contenu et les choix.' },
    steps: { en: [['Shape', 'Each project has its own function that gives every tile a position and a colour.'], ['Move', 'A small physics loop pulls the tiles to their new place and pushes them away from the cursor.'], ['Ask', 'Najm, the star, searches the site’s own text with BM25, in English and French.'], ['Publish', 'Every push to GitHub builds both languages and goes live on Vercel.']], fr: [['Former', 'Chaque projet a sa fonction, qui donne à chaque carreau une position et une couleur.'], ['Animer', 'Une petite boucle physique attire les carreaux vers leur place et les éloigne du curseur.'], ['Demander', 'Najm, l’étoile, cherche dans le texte du site avec BM25, en français et en anglais.'], ['Publier', 'Chaque envoi sur GitHub construit les deux langues et met le site en ligne sur Vercel.']] },
    lim: { en: 'Najm finds text but does not understand a question, and the 3D needs a recent browser.', fr: 'Najm retrouve du texte mais ne comprend pas vraiment une question, et la 3D demande un navigateur récent.' } }
];

export const MORE = [
  { id: 'eeg', shape: 'eeg', name: { en: 'EEG streams with agents', fr: 'Flux EEG et agents' }, repo: gh('eeg-multi-agent'), d: { en: 'Stores simulated EEG signals by priority across Redis, MongoDB and MinIO.', fr: 'Range des signaux EEG simulés par priorité entre Redis, MongoDB et MinIO.' }, tags: ['Kafka', 'FastAPI', 'React'] },
  { id: 'osteo', name: 'OsteoPredict', repo: gh('osteopredict-django'), d: { en: 'Osteoporosis risk questionnaire with doctor and patient spaces. My part: the web interface.', fr: 'Questionnaire de risque d’ostéoporose, espaces médecin et patient. Ma partie : l’interface web.' }, tags: ['Django', 'CatBoost'] },
  { id: 'cv', name: 'CV Matching', repo: gh('cv-matching-system'), d: { en: 'Compares a CV with a job offer and lists the missing terms.', fr: 'Compare un CV à une offre et liste les termes manquants.' }, tags: ['Flask', 'TF-IDF', 'scikit-learn'] },
  { id: 'marketing', name: { en: 'Customer analysis', fr: 'Analyse clients' }, repo: gh('Customer-Marketing-Analysis'), d: { en: 'Predicts campaign response and groups customers.', fr: 'Prédit la réponse à une campagne et segmente les clients.' }, tags: ['Random Forest', 'K-Means'] },
  { id: 'parking', name: 'SmartParking', repo: gh('SmartParking_System'), d: { en: 'Parking spaces, zone pricing and PDF receipts with a QR code.', fr: 'Places de parking, tarifs par zone et reçus PDF avec QR code.' }, tags: ['Django', 'SQLite'] }
];

export const SKILLS = [
  { t: { en: 'Programming', fr: 'Programmation' }, s: { Python: ['docusearch', 'recrutement', 'nutrivision', 'air', 'hdfs', 'eeg', 'osteo', 'cv', 'marketing', 'parking'], Java: ['kafka', 'air'], PHP: ['laravel'], SQL: ['laravel', 'osteo', 'parking', 'recrutement'], JavaScript: ['eeg', 'portfolio'] } },
  { t: { en: 'AI and data', fr: 'IA et données' }, s: { 'scikit-learn': ['cv', 'marketing'], pandas: ['marketing'], PyTorch: ['air'], Embeddings: ['docusearch'], 'BM25, TF-IDF': ['docusearch', 'cv', 'portfolio'], YOLOv8: ['nutrivision'], CatBoost: ['osteo'], 'Multi-agent': ['recrutement', 'air', 'eeg'], Optimisation: ['hdfs'] } },
  { t: { en: 'Big data and storage', fr: 'Big data et stockage' }, s: { Kafka: ['kafka', 'eeg'], 'Hadoop, HDFS': ['hdfs'], MongoDB: ['docusearch', 'eeg'], Redis: ['eeg'], MinIO: ['eeg'], MySQL: ['laravel'] } },
  { t: { en: 'Web and tools', fr: 'Web et outils' }, s: { Django: ['osteo', 'parking'], Flask: ['nutrivision', 'cv'], Streamlit: ['docusearch', 'recrutement', 'air'], FastAPI: ['eeg'], Laravel: ['laravel'], 'Spring Boot': ['kafka'], Docker: ['docusearch', 'kafka', 'eeg'], Git: ['docusearch', 'recrutement', 'kafka', 'air', 'portfolio'] } }
];
export const LARAVEL = { en: 'PhD student management app (internship, 2024)', fr: 'Application de gestion des doctorants (stage, 2024)' };

export const FAQ = [
  { q: { en: 'When are you available, and for how long?', fr: 'Quand êtes-vous disponible, et combien de temps ?' }, a: { en: 'Now, for a six-month end-of-studies (PFE) internship.', fr: 'Dès maintenant, pour un stage de fin d’études (PFE) de six mois.' }, x: 'available availability start date duration months internship disponible disponibilité début durée mois stage pfe quand when' },
  { q: { en: 'Where can you work?', fr: 'Où pouvez-vous travailler ?' }, a: { en: 'Kénitra, Rabat, Salé, Casablanca and Meknès, or remotely in Morocco.', fr: 'À Kénitra, Rabat, Salé, Casablanca et Meknès, ou à distance au Maroc.' }, x: 'remotely remote relocate live based habite where city cities location place remote où ville villes lieu distance télétravail' },
  { q: { en: 'Which roles are you looking for?', fr: 'Quels postes recherchez-vous ?' }, a: { en: 'Data and AI first: data science, machine learning, data engineering. Software and IT roles interest me too.', fr: 'Data et IA d’abord : data science, machine learning, data engineering. Le développement et l’IT m’intéressent aussi.' }, x: 'role job position scientist engineer poste métier recherche looking' },
  { q: { en: 'What did you do yourself in the team projects?', fr: 'Qu’avez-vous fait vous-même dans les projets d’équipe ?' }, a: { en: 'Each project above has a “My part” line. The repositories keep every teammate’s commits, so you can check.', fr: 'Chaque projet ci-dessus indique « Ma partie ». Les dépôts gardent les commits de chaque coéquipier, vous pouvez donc vérifier.' }, x: 'team teammates contribution équipe coéquipiers rôle' },
  { q: { en: 'Which languages do you speak?', fr: 'Quelles langues parlez-vous ?' }, a: { en: 'Arabic is my native language. I am fluent in French, and my English is B2.', fr: 'L’arabe est ma langue maternelle. Je parle couramment français, et mon anglais est de niveau B2.' }, x: 'speak language english french arabic parle langue langues anglais français arabe' }
];

export const CERTS = ['Machine Learning for Data Science Projects (IBM)', 'Data Fundamentals (IBM)', 'Python (Kaggle)', 'Pandas (Kaggle)'];

// Ready answers for Najm. `re` is tested on the question in lower case, without accents, in both languages.
export const ANSWERS = [
  { re: /^(hi|hello|hey|salut|bonjour|bonsoir|coucou|salam|slm|yo|good (morning|evening))\b/, only: 3, a: { en: 'Hi! Ask me about his projects, his studies or his internship.', fr: 'Bonjour ! Posez-moi une question sur ses projets, ses études ou son stage.' }, starters: 1 },
  { re: /\b(thanks?|thank you|thx|merci|choukran|shukran|bye|au revoir)\b/, only: 5, a: { en: 'You’re welcome! If you liked what you saw, his contact details are one click away.', fr: 'Avec plaisir ! Si le site vous a plu, ses coordonnées sont à un clic.' }, to: '#contact' },
  { re: /(who are you|what are you|qui es.tu|qui etes.vous|your name|ton nom|najm|are you (an? )?(ai|bot|robot)|chatgpt)/, a: { en: 'I’m Najm, “star” in Arabic. I search the text of this site and show you where the answer is. I don’t make anything up.', fr: 'Je suis Najm, « étoile » en arabe. Je cherche dans le texte de ce site et je vous montre où est la réponse. Je n’invente rien.' } },
  { re: /(best|strongest|favou?rite|top|main|flagship|most (impressive|important)|meilleur|prefere|plus (fort|important|impressionnant)|phare).{0,20}(proje|work|travail)|(proje\w*).{0,20}(best|strongest|meilleur|prefere|phare)/, h: { en: 'DocuSearch AI', fr: 'DocuSearch AI' }, a: { en: 'Start with this one: he built its AI module and search engine, and hybrid search scores 0.91 against 0.82 for keywords alone.', fr: 'Commencez par celui-ci : il a construit le module IA et le moteur de recherche, et la recherche hybride atteint 0,91 contre 0,82 pour les mots-clés seuls.' }, to: '#p-docusearch' },
  { re: /(who is|who s|who.s|qui est|c est qui|about (him|souhail)|present|introduce|resume|summary|tell me about (him|souhail)|parle.*(lui|souhail)|profil)/, h: { en: 'Souhail El Bettachi', fr: 'Souhail El Bettachi' }, a: { en: 'A second-year Master’s student in Big Data and AI in Kénitra. He mostly works in Python, on document search, intelligent agents and real-time data, and is available now for a six-month internship.', fr: 'Étudiant en deuxième année de Master Big Data et IA à Kénitra. Il travaille surtout en Python, sur la recherche documentaire, les agents intelligents et les données en temps réel, et il est disponible maintenant pour un stage de six mois.' }, to: '#journey' },
  { re: /(why (should|hire|him)|is he (good|serious)|pourquoi (lui|le|recruter|choisir)|embaucher|hire him|strength|points? forts?|qualites?)/, h: { en: 'Judge from the work', fr: 'Jugez sur pièces' }, a: { en: 'Twelve public projects, three with a video demo. Each says what he did himself and what its limits are.', fr: 'Douze projets publics, dont trois avec une démo vidéo. Chacun précise ce qu’il a fait lui-même et ses limites.' }, to: '#projects' },
  { re: /(contact|e?.?mail|phone|telephone|numero|number|whatsapp|call|appeler|joindre|reach|linkedin|write to)/, h: { en: 'Contact Souhail', fr: 'Contacter Souhail' }, a: 'contact', to: '#contact' },
  { re: /(\bcv\b|resume pdf|curriculum)/, h: { en: 'His CV', fr: 'Son CV' }, a: 'cv' },
  { re: /(salar|salaire|remuner|indemnit|gratification|\bpaid\b|\bpay\b|money)/, a: { en: 'That is for him to discuss with you directly.', fr: 'C’est à voir directement avec lui.' }, to: '#contact' },
  { re: /(video|\bdemos?\b)/, h: { en: 'Three video demos', fr: 'Trois démos vidéo' }, a: { en: 'DocuSearch AI, the recruiting agents and NutriVision each have a short recording.', fr: 'DocuSearch AI, les agents de recrutement et NutriVision ont chacun un court enregistrement.' }, to: '#projects' },
  { re: /(technolog|\bstack\b|skills?\b|competences?|languages? (de|does he (use|code))|langages?)/, open: 1, h: { en: 'His main tools', fr: 'Ses outils principaux' }, a: { en: 'Python, Java, SQL and PHP; scikit-learn, embeddings and PyTorch; Kafka, Hadoop and MongoDB; Django, Flask, Laravel and Docker.', fr: 'Python, Java, SQL et PHP ; scikit-learn, embeddings et PyTorch ; Kafka, Hadoop et MongoDB ; Django, Flask, Laravel et Docker.' }, to: '#skills' },
  { re: /(experience|worked|employ|compan|entreprise|travaille|stages? (precedent|passe)|background|parcours)/, open: 1, h: { en: 'Three work experiences', fr: 'Trois expériences' }, a: { en: 'IT Solutions Developer at GLCAR (2025), web development intern at Ibn Tofail University (2024) and IT support intern at HITECH-INFO (2023).', fr: 'Développeur Solutions Informatiques chez GLCAR (2025), stagiaire développement web à l’Université Ibn Tofail (2024) et stagiaire support informatique chez HITECH-INFO (2023).' }, to: '#journey' },
  { re: /(stud(y|ies)|education|degree|diplom|etudes?|formation|universit|master|licen[cs]e|bachelor|school|ecole)/, h: { en: 'His studies', fr: 'Ses études' }, a: { en: 'Master’s in Big Data and AI (2025 to 2027), Bachelor’s in Mathematics and Computer Science (2022 to 2025) and a BTS in Information Systems Development (2022 to 2024).', fr: 'Master Big Data et IA (2025 à 2027), Licence Mathématiques et Informatique (2022 à 2025) et BTS Développement des Systèmes Informatiques (2022 à 2024).' }, to: '#journey' },
  { re: /(certif)/, h: { en: 'Certificates', fr: 'Certifications' }, a: 'certs', to: '#journey' }
];
