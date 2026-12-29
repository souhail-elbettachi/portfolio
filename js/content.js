// All the text of the site lives here, in English and French.
// To put your CV online: drop the PDFs in /cv and write their paths below.
export const LINKS = {
  email: 'selbettachi446@gmail.com',
  github: 'https://github.com/souhail-elbettachi',
  linkedin: 'https://www.linkedin.com/in/el-bettachi-souhail-0a3550253/',
  cv: { data: '', it: '' } // e.g. { data: 'cv/souhail-data-ia.pdf', it: 'cv/souhail-it-si.pdf' }
};
const gh = r => `https://github.com/souhail-elbettachi/${r}`;

export const UI = {
  en: {
    title: 'Souhail El Bettachi, Data and AI portfolio',
    nav: { journey: 'Journey', projects: 'Projects', skills: 'Skills', faq: 'Questions', contact: 'Contact' },
    skip: 'Skip to content', theme: 'Switch between blue and white', menu: 'Menu',
    status: 'Open to a six-month PFE internship from January 2027',
    lead: 'I build search engines, multi-agent systems and data pipelines. I am in the second year of a Master’s in Big Data and AI at Ibn Tofail University, Kénitra.',
    see: 'See the projects', write: 'Write to me', cvData: 'CV for Data and AI (PDF)', cvIt: 'CV for IT and systems (PDF)',
    hint: 'Move through the tiles',
    journeyT: 'Studies and work', journeyP: 'Software development first, then mathematics and computer science, now big data. Work placements along the way.',
    all: 'Everything', edu: 'Studies', exp: 'Work',
    projectsT: 'Projects', projectsP: 'Scroll, and the tiles rebuild themselves into each system. Every number below comes from the project’s repository.',
    mine: 'My part', open: 'See how it works', code: 'Code on GitHub', steps: 'How it works', limits: 'Known limits', close: 'Close', shot: 'Screenshot of',
    moreT: 'More on GitHub',
    skillsT: 'Skills, and where I used them', skillsP: 'Pick a skill to see the work behind it.',
    used: 'Used in', none: 'No public repository for this one yet. Ask me about it.',
    faqT: 'Questions recruiters ask',
    contactT: 'Write to me', contactP: 'An internship, a project, or a question about something you saw here.',
    star: 'سهيل, Suhail, is the Arabic name of Canopus, the second-brightest star in the night sky and an old guide for desert travellers.',
    copy: 'Copy', copied: 'Copied', name: 'Your name', mail: 'Your email', msg: 'Message', send: 'Open in my mail app', copyMsg: 'Copy the message',
    sent: 'Your mail app should open with the message ready. If it does not, copy the message and send it to', needMsg: 'Write a message first.',
    foot: 'Designed and built around one idea: small tiles that work together.', top: 'Back to top',
    langs: 'Arabic (native), French (fluent), English (B2)', langT: 'Spoken languages',
    chat: { open: 'Ask Najm', title: 'Najm', sub: 'Searches this site with BM25, the keyword method in DocuSearch AI. No generated answers.', hi: 'Hi, I’m Najm. Ask me about Souhail’s projects, skills or internship.', ph: 'Ask about Kafka, dates, cities…', send: 'Ask', go: 'Show me', miss: 'I found nothing about that on this site. Souhail can answer it himself:', matched: 'Matched',
      starters: ['When is he available?', 'What did he do with Kafka?', 'Which cities?', 'Does he know Django?'] },
    say: { hero: 'Hi! I’m Najm. Click me to ask anything.', journey: 'This is the road he took to get here.', projects: 'Watch the tiles. They build each project.', skills: 'Pick a skill, I’ll show you the proof.', faq: 'Not in the list? Ask me.', contact: 'These tiles spell his name in Arabic.' }
  },
  fr: {
    title: 'Souhail El Bettachi, portfolio Data et IA',
    nav: { journey: 'Parcours', projects: 'Projets', skills: 'Compétences', faq: 'Questions', contact: 'Contact' },
    skip: 'Aller au contenu', theme: 'Passer du bleu au blanc', menu: 'Menu',
    status: 'Disponible pour un stage PFE de six mois dès janvier 2027',
    lead: 'Je construis des moteurs de recherche, des systèmes multi-agents et des pipelines de données. Je suis en deuxième année de Master Big Data et IA à l’Université Ibn Tofail, à Kénitra.',
    see: 'Voir les projets', write: 'M’écrire', cvData: 'CV Data et IA (PDF)', cvIt: 'CV IT et systèmes (PDF)',
    hint: 'Passez entre les carreaux',
    journeyT: 'Études et expériences', journeyP: 'D’abord le développement, puis les mathématiques et l’informatique, maintenant le big data. Avec des expériences en entreprise en chemin.',
    all: 'Tout', edu: 'Études', exp: 'Expériences',
    projectsT: 'Projets', projectsP: 'Faites défiler : les carreaux se réorganisent pour former chaque système. Tous les chiffres viennent du dépôt du projet.',
    mine: 'Ma partie', open: 'Voir le fonctionnement', code: 'Code sur GitHub', steps: 'Fonctionnement', limits: 'Limites connues', close: 'Fermer', shot: 'Capture d’écran de',
    moreT: 'Aussi sur GitHub',
    skillsT: 'Compétences, et où je les ai utilisées', skillsP: 'Choisissez une compétence pour voir le travail derrière.',
    used: 'Utilisé dans', none: 'Pas encore de dépôt public pour celle-ci. Posez-moi la question.',
    faqT: 'Les questions des recruteurs',
    contactT: 'Écrivez-moi', contactP: 'Un stage, un projet, ou une question sur ce que vous avez vu ici.',
    star: 'سهيل, Souhaïl, est le nom arabe de Canopus, la deuxième étoile la plus brillante du ciel et un ancien repère des voyageurs du désert.',
    copy: 'Copier', copied: 'Copié', name: 'Votre nom', mail: 'Votre email', msg: 'Message', send: 'Ouvrir dans ma messagerie', copyMsg: 'Copier le message',
    sent: 'Votre messagerie devrait s’ouvrir avec le message prêt. Sinon, copiez le message et envoyez-le à', needMsg: 'Écrivez d’abord un message.',
    foot: 'Conçu autour d’une idée : de petits carreaux qui travaillent ensemble.', top: 'Haut de page',
    langs: 'Arabe (langue maternelle), français (courant), anglais (B2)', langT: 'Langues parlées',
    chat: { open: 'Demander à Najm', title: 'Najm', sub: 'Cherche dans ce site avec BM25, la méthode par mots-clés de DocuSearch AI. Aucune réponse générée.', hi: 'Bonjour, je suis Najm. Posez-moi une question sur les projets, les compétences ou le stage de Souhail.', ph: 'Kafka, dates, villes…', send: 'Demander', go: 'Me montrer', miss: 'Je n’ai rien trouvé à ce sujet sur ce site. Souhail peut vous répondre :', matched: 'Mots trouvés',
      starters: ['Quand est-il disponible ?', 'Qu’a-t-il fait avec Kafka ?', 'Quelles villes ?', 'Connaît-il Django ?'] },
    say: { hero: 'Bonjour ! Je suis Najm. Cliquez pour me questionner.', journey: 'Voici le chemin qui l’a mené ici.', projects: 'Regardez les carreaux : ils forment chaque projet.', skills: 'Choisissez une compétence, je montre la preuve.', faq: 'Pas dans la liste ? Demandez-moi.', contact: 'Ces carreaux écrivent son prénom en arabe.' }
  }
};

export const JOURNEY = [
  { k: 'edu', when: { en: '2025 to 2027', fr: '2025 à 2027' }, t: { en: 'Master’s in Big Data and Artificial Intelligence', fr: 'Master Big Data et Intelligence Artificielle' }, at: { en: 'Ibn Tofail University, Kénitra', fr: 'Université Ibn Tofail, Kénitra' }, d: { en: 'Machine learning, deep learning, multi-agent systems, NoSQL, distributed storage and streaming. Second year in progress.', fr: 'Machine learning, deep learning, systèmes multi-agents, NoSQL, stockage distribué et streaming. Deuxième année en cours.' } },
  { k: 'exp', when: { en: 'July to October 2025', fr: 'Juillet à octobre 2025' }, t: { en: 'IT Solutions Developer', fr: 'Développeur Solutions Informatiques' }, at: { en: 'GLCAR, Khémisset', fr: 'GLCAR, Khémisset' }, d: { en: 'Technical and after-sales support for GPS tracking platforms (GL System, Secure, Booking, Franchise), and work with Coban 303, 306 and 311 trackers.', fr: 'Support technique et SAV des plateformes de géolocalisation (GL System, Secure, Booking, Franchise) et manipulation des boîtiers GPS Coban 303, 306 et 311.' } },
  { k: 'edu', when: { en: '2022 to 2025', fr: '2022 à 2025' }, t: { en: 'Bachelor’s in Mathematics and Computer Science', fr: 'Licence Mathématiques et Informatique (SMI)' }, at: { en: 'Ibn Tofail University, Kénitra', fr: 'Université Ibn Tofail, Kénitra' }, d: { en: 'Mathematics, algorithms, programming and databases.', fr: 'Mathématiques, algorithmique, programmation et bases de données.' } },
  { k: 'exp', when: { en: 'July to August 2024', fr: 'Juillet à août 2024' }, t: { en: 'Web development intern', fr: 'Stagiaire développement web' }, at: { en: 'Ibn Tofail University, Linguistics Department', fr: 'Université Ibn Tofail, département de linguistique' }, d: { en: 'Built a PHP and Laravel application to manage PhD students: structured data, administration and archiving.', fr: 'Développement d’une application PHP et Laravel de gestion des doctorants : structuration des données, administration et archivage.' } },
  { k: 'edu', when: { en: '2022 to 2024', fr: '2022 à 2024' }, t: { en: 'BTS in Information Systems Development', fr: 'BTS Développement des Systèmes Informatiques' }, at: { en: 'Lycée Technique Ibn Sina', fr: 'Lycée Technique Ibn Sina' }, d: { en: 'Two years of applied software development, database design and web programming.', fr: 'Deux ans de développement logiciel appliqué, de conception de bases de données et de programmation web.' } },
  { k: 'exp', when: { en: 'June to July 2023', fr: 'Juin à juillet 2023' }, t: { en: 'IT support intern', fr: 'Stagiaire support informatique' }, at: { en: 'HITECH-INFO, Khémisset', fr: 'HITECH-INFO, Khémisset' }, d: { en: 'Hardware maintenance, fault diagnosis and a PrestaShop store.', fr: 'Maintenance, diagnostic de pannes et travail avec PrestaShop.' } }
];

export const PROJECTS = [
  { id: 'docusearch', name: 'DocuSearch AI', repo: gh('docusearch-ai'), img: 'img/docusearch.webp', tags: ['Python', 'Streamlit', 'MongoDB', 'Embeddings', 'BM25'],
    one: { en: 'A search engine for PDF and text files that understands both the exact words and the meaning of a question.', fr: 'Un moteur de recherche dans des PDF et des textes, qui comprend les mots exacts et le sens d’une question.' },
    num: ['0.91', { en: 'nDCG@10 for hybrid search, against 0.82 for BM25 alone, on 42 labelled queries', fr: 'de nDCG@10 pour la recherche hybride, contre 0,82 pour BM25 seul, sur 42 requêtes annotées' }],
    mine: { en: 'The AI module, the hybrid search engine and its evaluation, in a team of four.', fr: 'Le module IA, le moteur de recherche hybride et son évaluation, dans une équipe de quatre.' },
    steps: { en: [['Read', 'PDF and TXT files are read page by page and cut into passages.'], ['Index', 'Each passage gets keywords, a summary and an embedding, all computed locally.'], ['Search', 'BM25 and semantic search run side by side.'], ['Fuse', 'Reciprocal rank fusion merges both rankings, with weights that adapt to the query.'], ['Check', 'Every result opens on its original PDF page.']], fr: [['Lire', 'Les PDF et TXT sont lus page par page et découpés en passages.'], ['Indexer', 'Chaque passage reçoit des mots-clés, un résumé et un embedding, calculés en local.'], ['Chercher', 'BM25 et la recherche sémantique tournent côte à côte.'], ['Fusionner', 'Une fusion par rangs combine les deux classements, avec des poids adaptés à la requête.'], ['Vérifier', 'Chaque résultat s’ouvre sur la page du PDF d’origine.']] },
    lim: { en: 'The test set is small (42 queries), so gaps between close methods are not significant.', fr: 'Le jeu d’évaluation est petit (42 requêtes) : les écarts entre méthodes proches ne sont pas significatifs.' } },
  { id: 'recrutement', name: { en: 'Agents that hire together', fr: 'Des agents qui recrutent ensemble' }, repo: gh('projet_sma_recrutement'), img: 'img/recrutement.webp', tags: ['Python', 'SPADE', 'Streamlit', 'Multi-agent'],
    one: { en: 'Five agents score candidates, argue, negotiate and vote. The recruiter keeps the final word.', fr: 'Cinq agents évaluent des candidats, argumentent, négocient et votent. Le recruteur garde le dernier mot.' },
    num: ['52', { en: 'automated tests around the agents, the negotiation and the vote', fr: 'tests automatiques autour des agents, de la négociation et du vote' }],
    mine: { en: 'Built by two of us, from the protocol to the interface.', fr: 'Réalisé à deux, du protocole à l’interface.' },
    steps: { en: [['Score', 'Technical, experience, education and soft-skill agents each rate the candidates alone.'], ['Propose', 'In up to three rounds, each agent puts forward a candidate.'], ['Argue', 'Agents raise reservations. A reservation that is heard lowers an opinion.'], ['Agree', 'The session stops as soon as all four accept the same person.'], ['Vote', 'Without agreement they vote, and the recruiter decides.']], fr: [['Évaluer', 'Les agents technique, expérience, formation et comportement notent chacun les candidats.'], ['Proposer', 'En trois tours au plus, chaque agent propose un candidat.'], ['Argumenter', 'Les agents émettent des réserves. Une réserve entendue fait baisser l’opinion.'], ['S’accorder', 'La session s’arrête dès que les quatre acceptent la même personne.'], ['Voter', 'Sans accord, ils votent, et le recruteur décide.']] },
    lim: { en: 'It runs on fictional candidates, and CVs are not read automatically.', fr: 'Il fonctionne sur des candidats fictifs, et les CV ne sont pas lus automatiquement.' } },
  { id: 'kafka', name: { en: 'Web logs, live', fr: 'Des logs web en direct' }, repo: gh('streaming-logs-kafka'), img: 'img/kafka.webp', tags: ['Java 17', 'Kafka Streams', 'Spring Boot', 'Docker'],
    one: { en: 'Two engines read the same Kafka stream from a real shop site: one uses Kafka Streams, the other hand-written Java concurrency. Both must find the same numbers.', fr: 'Deux moteurs lisent le même flux Kafka d’un vrai site marchand : l’un avec Kafka Streams, l’autre avec une concurrence Java écrite à la main. Les deux doivent trouver les mêmes chiffres.' },
    num: ['5 s', { en: 'windows, counted by both engines, with an alert when server errors pass 10%', fr: 'par fenêtre, comptée par les deux moteurs, avec une alerte dès que les erreurs serveur passent 10 %' }],
    mine: { en: 'Checking that both engines agree, the benchmark and the report, in a team of six.', fr: 'La vérification des deux moteurs, le benchmark et le rapport, dans une équipe de six.' },
    steps: { en: [['Shop', 'A Spring Boot store writes a real Tomcat access log.'], ['Collect', 'A Java collector follows the file and sends every line to Kafka.'], ['Stream', 'Three brokers and eight partitions carry the web-logs topic.'], ['Count twice', 'Kafka Streams and a manual thread pool count requests and 5xx errors.'], ['Alert', 'A live console compares both and raises the alarm.']], fr: [['Boutique', 'Un site Spring Boot écrit un vrai journal d’accès Tomcat.'], ['Collecte', 'Un collecteur Java suit le fichier et envoie chaque ligne à Kafka.'], ['Flux', 'Trois brokers et huit partitions portent le topic web-logs.'], ['Double calcul', 'Kafka Streams et un pool de threads manuel comptent requêtes et erreurs 5xx.'], ['Alerte', 'Une console compare les deux en direct et déclenche l’alarme.']] },
    lim: null },
  { id: 'air', name: { en: 'Air quality, six hours ahead', fr: 'La qualité de l’air, six heures à l’avance' }, repo: gh('air-quality-sma-gnn'), img: 'img/air.webp', tags: ['PyTorch', 'GNN', 'LSTM', 'JADE', 'Streamlit'],
    one: { en: 'Twelve Beijing stations become agents that share readings, ask their neighbours for help and forecast the PM2.5 class.', fr: 'Douze stations de Pékin deviennent des agents qui partagent leurs mesures, demandent de l’aide à leurs voisines et prévoient la classe de PM2.5.' },
    num: ['89%', { en: 'of injected sensor faults detected when agents cooperate, against 59% alone', fr: 'des pannes de capteurs injectées sont détectées quand les agents coopèrent, contre 59 % seuls' }],
    mine: { en: 'Data preparation and the station graph, in a team of four.', fr: 'La préparation des données et le graphe des stations, dans une équipe de quatre.' },
    steps: { en: [['Clean', 'Hourly readings are cleaned and split in time order.'], ['Connect', 'The twelve stations become a graph.'], ['Learn', 'Gradient boosting, LSTM, federated LSTM and a graph network are compared.'], ['Cooperate', 'Uncertain stations ask neighbours and weigh their votes.'], ['Replay', 'A dashboard replays the test data hour by hour.']], fr: [['Nettoyer', 'Les mesures horaires sont nettoyées et découpées dans l’ordre du temps.'], ['Relier', 'Les douze stations deviennent un graphe.'], ['Apprendre', 'Gradient boosting, LSTM, LSTM fédéré et réseau de graphe sont comparés.'], ['Coopérer', 'Une station incertaine interroge ses voisines et pondère leurs votes.'], ['Rejouer', 'Un tableau de bord rejoue les données de test heure par heure.']] },
    lim: { en: 'Forecasting stays hard: the final ensemble reaches 0.535 macro F1, against 0.491 for simple persistence.', fr: 'La prévision reste difficile : l’ensemble final atteint 0,535 de F1 macro, contre 0,491 pour la simple persistance.' } },
  { id: 'hdfs', name: { en: 'Balancing a Hadoop cluster', fr: 'Équilibrer un cluster Hadoop' }, repo: gh('hdfs-placement-optimization'), img: 'img/hdfs.webp', tags: ['Python', 'Hadoop', 'Genetic algorithm', 'PSO'],
    one: { en: 'A genetic algorithm and a particle swarm look for a better home for every HDFS block.', fr: 'Un algorithme génétique et un essaim particulaire cherchent une meilleure place pour chaque bloc HDFS.' },
    num: ['0.96', { en: 'Jain fairness index with the genetic algorithm, from 0.39 at the start, in a 2,000-block simulation', fr: 'd’indice de Jain avec l’algorithme génétique, contre 0,39 au départ, dans une simulation de 2 000 blocs' }],
    mine: { en: 'The genetic algorithm: chromosome, fitness, selection, crossover and mutation, in a team of three.', fr: 'L’algorithme génétique : chromosome, fitness, sélection, croisement et mutation, dans une équipe de trois.' },
    steps: { en: [['Encode', 'A solution lists which nodes hold each block’s replicas.'], ['Score', 'Balance, data locality and migration cost make the fitness.'], ['Evolve', 'Selection, crossover and mutation improve the placements.'], ['Compare', 'Results are set against the starting placement and a swarm method.']], fr: [['Encoder', 'Une solution indique quels nœuds portent les répliques de chaque bloc.'], ['Noter', 'Équilibre, localité et coût de migration composent la fitness.'], ['Évoluer', 'Sélection, croisement et mutation améliorent les placements.'], ['Comparer', 'Les résultats sont comparés au placement de départ et à un essaim.']] },
    lim: { en: 'Simulation only. The swarm balances better (0.99) and faster; the genetic algorithm respects capacity better, and neither removes every overflow.', fr: 'En simulation seulement. L’essaim équilibre mieux (0,99) et plus vite ; l’algorithme génétique respecte mieux les capacités, et aucun ne supprime tous les dépassements.' } },
  { id: 'nutrivision', name: 'NutriVision', repo: gh('NutriVision-Multi-Detect'), img: 'img/nutrivision.webp', tags: ['YOLOv8', 'Flask', 'SQLAlchemy', 'Python'],
    one: { en: 'Take a photo of a meal. It names the foods, estimates the calories and warns about your allergies.', fr: 'Prenez un repas en photo. Il nomme les aliments, estime les calories et prévient selon vos allergies.' },
    num: ['43', { en: 'foods recognised, several at a time in one photo', fr: 'aliments reconnus, plusieurs à la fois sur une photo' }],
    mine: { en: 'Everything. This one is a personal project.', fr: 'Tout. C’est un projet personnel.' },
    steps: { en: [['Profile', 'You enter your age, size, allergies and conditions.'], ['Detect', 'YOLOv8 finds the foods and counts them.'], ['Look up', 'Each food is matched to its nutrition values.'], ['Warn', 'The meal is compared with your profile to raise alerts.']], fr: [['Profil', 'Vous indiquez âge, taille, allergies et maladies.'], ['Détecter', 'YOLOv8 trouve les aliments et les compte.'], ['Relier', 'Chaque aliment est relié à ses valeurs nutritionnelles.'], ['Alerter', 'Le repas est comparé au profil pour lever des alertes.']] },
    lim: { en: 'Every item counts as 100 g, since portions are not measured, and detection makes mistakes. It does not replace reading labels.', fr: 'Chaque aliment compte pour 100 g, car les portions ne sont pas mesurées, et la détection se trompe parfois. Il ne remplace pas la lecture des étiquettes.' } }
];

export const MORE = [
  { id: 'eeg', shape: 'eeg', name: { en: 'EEG streams with agents', fr: 'Flux EEG et agents' }, repo: gh('eeg-multi-agent'), d: { en: 'Stores simulated EEG signals by priority across Redis, MongoDB and MinIO.', fr: 'Range des signaux EEG simulés par priorité entre Redis, MongoDB et MinIO.' }, tags: ['Kafka', 'FastAPI', 'React'] },
  { id: 'osteo', name: 'OsteoPredict', repo: gh('osteopredict-django'), d: { en: 'Osteoporosis risk questionnaire with doctor and patient spaces. My part: the web interface.', fr: 'Questionnaire de risque d’ostéoporose, espaces médecin et patient. Ma partie : l’interface web.' }, tags: ['Django', 'CatBoost'] },
  { id: 'cv', name: 'CV Matching', repo: gh('cv-matching-system'), d: { en: 'Compares a CV with a job offer and lists the missing terms.', fr: 'Compare un CV à une offre et liste les termes manquants.' }, tags: ['Flask', 'TF-IDF', 'scikit-learn'] },
  { id: 'marketing', name: { en: 'Customer analysis', fr: 'Analyse clients' }, repo: gh('Customer-Marketing-Analysis'), d: { en: 'Predicts campaign response and groups customers.', fr: 'Prédit la réponse à une campagne et segmente les clients.' }, tags: ['Random Forest', 'K-Means'] },
  { id: 'parking', name: 'SmartParking', repo: gh('SmartParking_System'), d: { en: 'Parking spaces, zone pricing and PDF receipts with a QR code.', fr: 'Places de parking, tarifs par zone et reçus PDF avec QR code.' }, tags: ['Django', 'SQLite'] }
];

export const SKILLS = [
  { t: { en: 'Programming', fr: 'Programmation' }, s: { Python: ['docusearch', 'recrutement', 'nutrivision', 'air', 'hdfs', 'eeg', 'osteo', 'cv', 'marketing', 'parking'], Java: ['kafka', 'air'], PHP: ['laravel'], JavaScript: ['eeg'], SQL: [], C: [], 'C++': [] } },
  { t: { en: 'AI and data', fr: 'IA et données' }, s: { 'scikit-learn': ['cv', 'marketing'], pandas: ['marketing'], PyTorch: ['air'], Embeddings: ['docusearch'], 'BM25, TF-IDF': ['docusearch', 'cv'], YOLOv8: ['nutrivision'], CatBoost: ['osteo'], 'Multi-agent': ['recrutement', 'air', 'eeg'], Optimisation: ['hdfs'] } },
  { t: { en: 'Big data and storage', fr: 'Big data et stockage' }, s: { Kafka: ['kafka', 'eeg'], 'Hadoop, HDFS': ['hdfs'], MongoDB: ['docusearch', 'eeg'], Redis: ['eeg'], MinIO: ['eeg'], MySQL: [], Oracle: [], 'SQL Server': [] } },
  { t: { en: 'Web and tools', fr: 'Web et outils' }, s: { Django: ['osteo', 'parking'], Flask: ['nutrivision', 'cv'], Streamlit: ['docusearch', 'recrutement', 'air'], FastAPI: ['eeg'], Laravel: ['laravel'], 'Spring Boot': ['kafka'], Docker: ['docusearch', 'kafka', 'eeg'], Git: ['docusearch', 'recrutement', 'kafka', 'air'], Linux: [], UML: [] } }
];
export const LARAVEL = { en: 'PhD student management app (internship, 2024)', fr: 'Application de gestion des doctorants (stage, 2024)' };

export const FAQ = [
  { q: { en: 'When are you available, and for how long?', fr: 'Quand êtes-vous disponible, et combien de temps ?' }, a: { en: 'From January 2027, for a six-month end-of-studies (PFE) internship.', fr: 'Dès janvier 2027, pour un stage de fin d’études (PFE) de six mois.' }, x: 'available availability start date duration months internship disponible disponibilité début durée mois stage pfe quand when' },
  { q: { en: 'Where can you work?', fr: 'Où pouvez-vous travailler ?' }, a: { en: 'Kénitra, Rabat, Salé, Casablanca and Meknès, or remotely in Morocco.', fr: 'À Kénitra, Rabat, Salé, Casablanca et Meknès, ou à distance au Maroc.' }, x: 'where city cities location place remote où ville villes lieu distance télétravail' },
  { q: { en: 'Which roles are you looking for?', fr: 'Quels postes recherchez-vous ?' }, a: { en: 'Data and AI first: data science, machine learning, data engineering. Software and IT roles interest me too.', fr: 'Data et IA d’abord : data science, machine learning, data engineering. Le développement et l’IT m’intéressent aussi.' }, x: 'role job position scientist engineer poste métier recherche looking' },
  { q: { en: 'What did you do yourself in the team projects?', fr: 'Qu’avez-vous fait vous-même dans les projets d’équipe ?' }, a: { en: 'Each project above has a “My part” line. The repositories keep every teammate’s commits, so you can check.', fr: 'Chaque projet ci-dessus indique « Ma partie ». Les dépôts gardent les commits de chaque coéquipier, vous pouvez donc vérifier.' }, x: 'team teammates contribution équipe coéquipiers rôle' },
  { q: { en: 'Which languages do you speak?', fr: 'Quelles langues parlez-vous ?' }, a: { en: 'Arabic is my native language. I am fluent in French, and my English is B2.', fr: 'L’arabe est ma langue maternelle. Je parle couramment français, et mon anglais est de niveau B2.' }, x: 'speak language english french arabic parle langue langues anglais français arabe' }
];
