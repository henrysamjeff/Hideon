// Notes et leçons - À personnaliser selon vos besoins
const notes = [
    {
        id: 1,
        subject: "Mathématiques",
        title: "Théorème de Pythagore",
        content: "Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés. Formule: a² + b² = c²",
        reviewed: false
    },
    {
        id: 2,
        subject: "Histoire",
        title: "La Révolution Française",
        content: "La Révolution française (1789-1799) a marqué la fin de l'Ancien Régime et l'avènement de la République. Principales dates: 14 juillet 1789 (prise de la Bastille), 26 août 1789 (Déclaration des droits de l'homme).",
        reviewed: false
    },
    {
        id: 3,
        subject: "Sciences",
        title: "Photosynthèse",
        content: "Processus par lequel les plantes vertes convertissent l'énergie lumineuse en énergie chimique. Équation: 6CO₂ + 6H₂O + lumière → C₆H₁₂O₆ + 6O₂",
        reviewed: false
    },
    {
        id: 4,
        subject: "Français",
        title: "Les figures de style",
        content: "Métaphore: comparaison sans outil de comparaison. Ex: 'Cette femme est une lionne'. Métonymie: désigner un objet par un autre qui lui est lié. Ex: 'Boire un verre' (le contenu).",
        reviewed: false
    },
    {
        id: 5,
        subject: "Géographie",
        title: "Les climats en France",
        content: "Climat océanique (ouest): précipitations régulières, températures douces. Climat continental (est): hivers froids, étés chauds. Climat méditerranéen (sud): étés chauds et secs, hivers doux.",
        reviewed: false
    },
    {
        id: 6,
        subject: "Physique",
        title: "Les lois de Newton",
        content: "1ère loi: principe d'inertie. 2ème loi: F = m × a. 3ème loi: principe d'action-réaction (à toute action correspond une réaction égale et opposée).",
        reviewed: false
    }
];

// Questions de révision
const quizQuestions = [
    {
        question: "Quelle est la formule du théorème de Pythagore?",
        answer: "a² + b² = c²",
        subject: "Mathématiques"
    },
    {
        question: "Quand a eu lieu la prise de la Bastille?",
        answer: "14 juillet 1789",
        subject: "Histoire"
    },
    {
        question: "Quelle est l'équation de la photosynthèse?",
        answer: "6CO₂ + 6H₂O + lumière → C₆H₁₂O₆ + 6O₂",
        subject: "Sciences"
    },
    {
        question: "Qu'est-ce qu'une métaphore?",
        answer: "Une comparaison sans outil de comparaison",
        subject: "Français"
    },
    {
        question: "Quel type de climat trouve-t-on dans le sud de la France?",
        answer: "Climat méditerranéen",
        subject: "Géographie"
    },
    {
        question: "Quelle est la deuxième loi de Newton?",
        answer: "F = m × a",
        subject: "Physique"
    }
];

// Messages de motivation
const motivationMessages = [
    "Tu progresses bien! Continue comme ça!",
    "Chaque effort te rapproche de tes objectifs!",
    "La persévérance est la clé du succès!",
    "Tu es sur la bonne voie, ne lâche rien!",
    "Les difficultés sont des opportunités déguisées!",
    "Ton travail acharné portera ses fruits!",
    "Rappelle-toi pourquoi tu as commencé!",
    "Chaque jour d'étude te rend plus compétent!",
    "Tu es capable de grandes choses!",
    "La connaissance est un pouvoir, continue d'apprendre!"
];