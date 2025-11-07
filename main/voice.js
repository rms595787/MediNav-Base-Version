// voice.js
let recognition;
let isListening = false;

// Load voices & greeting after page load
window.onload = function () {
  setTimeout(speakMessage, 40000);
};

// Text to speech function
function speakMessage() {
  if ("speechSynthesis" in window) {
    const msg = new SpeechSynthesisUtterance(
      "If you want an appointment with the doctor, please say 'book an appointment'. Tap the mic to start."
    );

    msg.voice =
      speechSynthesis.getVoices().find((v) => v.name.includes("Google")) ||
      null;
    window.speechSynthesis.speak(msg);
  }
}

// Initialize Speech Recognition (But DO NOT start!)
function initSpeechRecognition() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.log("❌ Speech recognition not supported.");
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => console.log("🎙️ Voice recognition started...");
  recognition.onend = () => console.log("🛑 Voice recognition ended.");

  recognition.onresult = function (event) {
    let transcript = event.results[0][0].transcript.toLowerCase();
    console.log("User said:", transcript);

    if (transcript.includes("book an appointment")) {
      window.location.href = "appoinment.html";
    }
  };

  recognition.onerror = (e) => console.log("⚠️ Voice error:", e.error);
}

// Call initialization ONCE
initSpeechRecognition();

// ✅ Toggle Voice Button Function
function toggleVoice() {
  if (!recognition) return;

  if (!isListening) {
    recognition.start();
    isListening = true;
  } else {
    recognition.stop();
    isListening = false;
  }
}
