const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
    alert("Votre navigateur ne supporte pas l'API Speech Recognition.");
} else {
    const recognition = new SpeechRecognition();
    recognition.lang = 'fr-FR';
    recognition.interimResults = true; // Active les résultats intermédiaires
    recognition.continuous = true;

    const startButton = document.getElementById('startButton');
    const stopButton = document.getElementById('stopButton');
    const statusDiv = document.getElementById('status');
    const transcriptsDiv = document.getElementById('transcripts');

    recognition.onstart = function() {
        statusDiv.textContent = 'Statut: Écoute en cours...';
        statusDiv.style.color = 'green';
        startButton.disabled = true;
        stopButton.disabled = false;
    };

    recognition.onresult = function(event) {
        const last = event.results.length - 1;
        const transcript = event.results[last][0].transcript;
        const isFinal = event.results[last].isFinal;

        const p = document.createElement('p');
        p.classList.add('transcript-item');
        p.textContent = transcript;

        if (!isFinal) {
            transcriptsDiv.innerHTML = ''; // Nettoie pour les résultats intermédiaires
            p.style.color = 'gray';
        } else {
            p.style.color = 'black';
        }
        transcriptsDiv.prepend(p);
    };

    recognition.onerror = function(event) {
        console.error('Erreur:', event.error);
        statusDiv.textContent = `Statut: Erreur (${event.error})`;
        statusDiv.style.color = 'red';
        startButton.disabled = false;
        stopButton.disabled = true;
    };

    recognition.onend = function() {
        statusDiv.textContent = 'Statut: Écoute terminée.';
        statusDiv.style.color = 'gray';
        startButton.disabled = false;
        stopButton.disabled = true;
    };

    startButton.addEventListener('click', () => recognition.start());
    stopButton.addEventListener('click', () => recognition.stop());
}
