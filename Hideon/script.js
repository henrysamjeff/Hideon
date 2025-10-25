// Éléments DOM
const notesContainer = document.getElementById('notes-container');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendMessageBtn = document.getElementById('send-message');
const readNotesBtn = document.getElementById('read-notes');
const motivationBtn = document.getElementById('motivation');
const quizBtn = document.getElementById('quiz');
const voiceControlBtn = document.getElementById('voice-control');
const robotMouth = document.getElementById('robot-mouth');
const progressBar = document.getElementById('progress');
const progressText = document.getElementById('progress-text');

// Variables globales
let speechSynthesis = window.speechSynthesis;
let recognition = null;
let isListening = false;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    loadNotes();
    updateProgress();
    initializeSpeechRecognition();
    
    // Événements
    sendMessageBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    readNotesBtn.addEventListener('click', readNotes);
    motivationBtn.addEventListener('click', sendMotivation);
    quizBtn.addEventListener('click', askQuizQuestion);
    voiceControlBtn.addEventListener('click', toggleVoiceRecognition);
});

// Charger les notes depuis le localStorage ou utiliser les notes par défaut
function loadNotes() {
    let savedNotes = localStorage.getItem('studyNotes');
    
    if (savedNotes) {
        const parsedNotes = JSON.parse(savedNotes);
        displayNotes(parsedNotes);
    } else {
        // Première utilisation, sauvegarder les notes par défaut
        localStorage.setItem('studyNotes', JSON.stringify(notes));
        displayNotes(notes);
    }
}

// Afficher les notes dans l'interface
function displayNotes(notesArray) {
    notesContainer.innerHTML = '';
    
    notesArray.forEach(note => {
        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';
        noteCard.innerHTML = `
            <h3>${note.subject} - ${note.title}</h3>
            <p>${note.content}</p>
            <button class="mark-reviewed" data-id="${note.id}">
                ${note.reviewed ? '✓ Révisé' : 'Marquer comme révisé'}
            </button>
        `;
        notesContainer.appendChild(noteCard);
    });
    
    // Ajouter les événements pour les boutons "Marquer comme révisé"
    document.querySelectorAll('.mark-reviewed').forEach(button => {
        button.addEventListener('click', function() {
            const noteId = parseInt(this.getAttribute('data-id'));
            markNoteAsReviewed(noteId);
        });
    });
}

// Marquer une note comme révisée
function markNoteAsReviewed(noteId) {
    let savedNotes = JSON.parse(localStorage.getItem('studyNotes'));
    const noteIndex = savedNotes.findIndex(note => note.id === noteId);
    
    if (noteIndex !== -1) {
        savedNotes[noteIndex].reviewed = !savedNotes[noteIndex].reviewed;
        localStorage.setItem('studyNotes', JSON.stringify(savedNotes));
        displayNotes(savedNotes);
        updateProgress();
        
        // Message de confirmation
        const message = savedNotes[noteIndex].reviewed 
            ? `Excellent! Tu as révisé "${savedNotes[noteIndex].title}"` 
            : `J'ai noté que tu veux revoir "${savedNotes[noteIndex].title}"`;
        
        addMessageToChat(message, 'robot');
        speakText(message);
    }
}

// Mettre à jour la barre de progression
function updateProgress() {
    const savedNotes = JSON.parse(localStorage.getItem('studyNotes'));
    const reviewedCount = savedNotes.filter(note => note.reviewed).length;
    const totalCount = savedNotes.length;
    const progressPercentage = Math.round((reviewedCount / totalCount) * 100);
    
    progressBar.style.width = `${progressPercentage}%`;
    progressText.textContent = `${progressPercentage}% complété`;
}

// Ajouter un message au chat
function addMessageToChat(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.textContent = message;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Envoyer un message depuis l'input utilisateur
function sendMessage() {
    const message = userInput.value.trim();
    
    if (message) {
        addMessageToChat(message, 'user');
        userInput.value = '';
        
        // Réponse automatique de l'assistant
        setTimeout(() => {
            let response = "Je comprends votre message. Comment puis-je vous aider avec vos révisions?";
            
            if (message.toLowerCase().includes('bonjour') || message.toLowerCase().includes('salut')) {
                response = "Bonjour! Je suis votre assistant de révision. Comment puis-je vous aider aujourd'hui?";
            } else if (message.toLowerCase().includes('merci')) {
                response = "De rien! N'hésitez pas si vous avez d'autres questions.";
            } else if (message.toLowerCase().includes('aide')) {
                response = "Je peux vous aider à réviser vos notes, vous envoyer des messages de motivation, ou vous poser des questions pour tester vos connaissances.";
            }
            
            addMessageToChat(response, 'robot');
            speakText(response);
        }, 1000);
    }
}

// Lire les notes à haute voix
function readNotes() {
    const savedNotes = JSON.parse(localStorage.getItem('studyNotes'));
    let textToRead = "Voici un résumé de vos notes: ";
    
    savedNotes.forEach(note => {
        textToRead += `En ${note.subject}, ${note.title}: ${note.content}. `;
    });
    
    addMessageToChat("Je vais vous lire un résumé de vos notes.", 'robot');
    speakText(textToRead);
}

// Envoyer un message de motivation
function sendMotivation() {
    const randomIndex = Math.floor(Math.random() * motivationMessages.length);
    const message = motivationMessages[randomIndex];
    
    addMessageToChat(message, 'robot');
    speakText(message);
}

// Poser une question de quiz
function askQuizQuestion() {
    const randomIndex = Math.floor(Math.random() * quizQuestions.length);
    const question = quizQuestions[randomIndex];
    
    addMessageToChat(`Question: ${question.question} (Sujet: ${question.subject})`, 'robot');
    speakText(`Voici une question de révision: ${question.question}`);
    
    // Stocker la réponse correcte pour vérification ultérieure
    localStorage.setItem('currentQuizAnswer', question.answer);
}

// Parler avec animation de la bouche
function speakText(text) {
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    
    // Animation de la bouche pendant la parole
    utterance.onstart = function() {
        robotMouth.classList.add('talking');
    };
    
    utterance.onend = function() {
        robotMouth.classList.remove('talking');
    };
    
    speechSynthesis.speak(utterance);
}

// Initialiser la reconnaissance vocale
function initializeSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'fr-FR';
        
        recognition.onstart = function() {
            isListening = true;
            voiceControlBtn.classList.add('listening');
            voiceControlBtn.textContent = "Écoute en cours...";
            addMessageToChat("Je vous écoute...", 'robot');
        };
        
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            addMessageToChat(transcript, 'user');
            
            // Traiter la commande vocale
            processVoiceCommand(transcript);
        };
        
        recognition.onerror = function(event) {
            console.error('Erreur de reconnaissance vocale:', event.error);
            addMessageToChat("Désolé, je n'ai pas compris. Pouvez-vous répéter?", 'robot');
        };
        
        recognition.onend = function() {
            isListening = false;
            voiceControlBtn.classList.remove('listening');
            voiceControlBtn.textContent = "Activer la reconnaissance vocale";
        };
    } else {
        voiceControlBtn.disabled = true;
        voiceControlBtn.textContent = "Reconnaissance vocale non supportée";
        addMessageToChat("Votre navigateur ne supporte pas la reconnaissance vocale.", 'robot');
    }
}

// Activer/désactiver la reconnaissance vocale
function toggleVoiceRecognition() {
    if (recognition) {
        if (!isListening) {
            recognition.start();
        } else {
            recognition.stop();
        }
    }
}

// Traiter les commandes vocales
function processVoiceCommand(command) {
    command = command.toLowerCase();
    
    if (command.includes('lire') || command.includes('notes')) {
        readNotes();
    } else if (command.includes('motivation') || command.includes('encourage')) {
        sendMotivation();
    } else if (command.includes('question') || command.includes('quiz')) {
        askQuizQuestion();
    } else if (command.includes('arrêter') || command.includes('stop')) {
        if (speechSynthesis.speaking) {
            speechSynthesis.cancel();
            addMessageToChat("J'ai arrêté de parler.", 'robot');
        }
    } else {
        // Vérifier si c'est une réponse à une question de quiz
        const currentAnswer = localStorage.getItem('currentQuizAnswer');
        if (currentAnswer && command.includes(currentAnswer.toLowerCase())) {
            addMessageToChat("Correct! Bonne réponse!", 'robot');
            speakText("Correct! Bonne réponse!");
            localStorage.removeItem('currentQuizAnswer');
        } else if (currentAnswer) {
            addMessageToChat(`Ce n'est pas tout à fait ça. La bonne réponse est: ${currentAnswer}`, 'robot');
            speakText(`Ce n'est pas tout à fait ça. La bonne réponse est: ${currentAnswer}`);
            localStorage.removeItem('currentQuizAnswer');
        } else {
            addMessageToChat("Je ne comprends pas cette commande. Essayez 'lire mes notes', 'message de motivation' ou 'question de révision'.", 'robot');
            speakText("Je ne comprends pas cette commande. Essayez 'lire mes notes', 'message de motivation' ou 'question de révision'.");
        }
    }
}