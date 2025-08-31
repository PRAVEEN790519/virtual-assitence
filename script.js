let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voiceimg = document.querySelector("#voiceimg");

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "hi-GB";  // You can change this to 'en-US' if needed
    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    let day = new Date();
    let hours = day.getHours();
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir");
    }
    else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon Sir");
    }
    else {
        speak("Good Evening Sir");
    }
}

window.addEventListener('load', () => {
    wishMe();
});

// Speech Recognition setup
let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!speechRecognition) {
    alert("Speech Recognition is not supported in this browser.");
} else {
    let recognition = new speechRecognition();
    recognition.continuous = true;  // Keep listening for longer
    recognition.interimResults = true;  // Get results while speaking
    recognition.lang = "en-US";  // Change language to English if needed

    let timeout; // Variable to track the timeout

    recognition.onstart = () => {
        console.log("Speech Recognition started...");
        voiceimg.style.display = "block"; // Show voice animation
        speak("I am listening. Please say something.");
    };

    recognition.onend = () => {
        console.log("Speech Recognition ended.");
        voiceimg.style.display = "none"; // Hide voice animation
        clearTimeout(timeout); // Clear timeout on end
    };

    recognition.onerror = (event) => {
        console.log("Speech Recognition error", event.error);
        if (event.error === "no-speech") {
            speak("I didn't hear anything. Please try again.");
        } else {
            speak("Sorry, there was an issue with the speech recognition.");
        }
        voiceimg.style.display = "none"; // Hide the voice animation in case of an error
    };

    recognition.onresult = (event) => {
        let currentIndex = event.resultIndex;
        let transcript = event.results[currentIndex][0].transcript.toLowerCase(); // Convert to lowercase
        content.innerText = transcript;
        console.log("Transcript: ", transcript);
        takeCommand(transcript); // Process command only if it's not a repeated failure
    };

    btn.addEventListener("click", () => {
        console.log("Button clicked, starting recognition...");
        recognition.start();
        btn.style.display = "none"; // Hide the button after starting
        startTimeout(); // Start the timeout after starting the recognition
    });

    function startTimeout() {
        timeout = setTimeout(() => {
            console.log("Speech recognition timed out.");
            speak("I didn't hear anything. Please try again.");
            recognition.stop(); // Stop recognition after timeout
            btn.style.display = "block"; // Show the button to start again
        }, 5000); // Timeout after 5 seconds of inactivity
    }
}

function takeCommand(message) {
    console.log("Command received: ", message); // For debugging

    // Process commands
    if (message.includes("hello") || message.includes("hey")) {
        speak("Hello Sir, what can I help you with?");
    }
    else if (message.includes("who are you")) {
        speak("I am a virtual assistant, created by Praveen Sir.");
    }
    else if (message.includes("open youtube") || message.includes("youtube")) {
        speak("Opening YouTube...");
        window.open("https://www.youtube.com/");
    }
    else if (message.includes("open google") || message.includes("google")) {
        speak("Opening Google...");
        window.open("https://www.google.com/");
    }
    else if (message.includes("open facebook") || message.includes("facebook")) {
        speak("Opening Facebook...");
        window.open("https://www.facebook.com/");
    }
    else if (message.includes("open instagram") || message.includes("instagram")) {
        speak("Opening Instagram...");
        window.open("https://www.instagram.com/");
    }
    else if (message.includes("open twitter") || message.includes("twitter")) {
        speak("Opening Twitter...");
        window.open("https://www.twitter.com/");
    }
    else if (message.includes("open linkedin") || message.includes("linkedin")) {
        speak("Opening LinkedIn...");
        window.open("https://www.linkedin.com/");
    }
    else if (message.includes("open striver sheet") || message.includes("striver sheet")) {
        speak("Opening Striver Sheet...");
        window.open("https://takeuforward.org/");
    }
    else if (message.includes("open gate") || message.includes("gate")) {
        speak("Opening Gate...");
        window.open("https://github.com/");
    }
    else {
        speak("Sorry, I didn't understand that. Could you try again?");
        // Optionally restart recognition if needed
        recognition.start();
    }
}
