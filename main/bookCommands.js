// Dummy data for doctors by category
const doctorCategories = {
  "orthopedic surgeon": [
    "Dr. John Smith - Specializes in bone and joint health. Available for appointments on Mondays and Wednesdays.",
    "Dr. Alice Johnson - Specializes in sports injuries. Available for appointments on Tuesdays and Thursdays.",
  ],

  cardiologist: [
    "Dr. Emily Johnson - Specializes in heart conditions. Available for appointments on Tuesdays and Thursdays.",
    "Dr. David Lee - Specializes in hypertension and cholesterol management. Available for appointments on Wednesdays and Fridays.",
  ],
  "general physician": [
    "Dr. Michael Brown - General health check-ups and treatment. Available for appointments every weekday.",
    "Dr. Laura Wilson - Specializes in preventive medicine. Available for appointments on Mondays and Fridays.",
  ],
  gynecologist: [
    "Dr. Sarah Davis - Specializes in women’s health. Available for appointments on Fridays.",
    "Dr. Jessica Adams - Specializes in obstetrics. Available for appointments on Mondays and Wednesdays.",
  ],
};

let selectedDoctor = "";
let selectedVoice = null;
let recognition = null;
let isListening = false;

// Load voice when available
window.speechSynthesis.onvoiceschanged = () => {
  selectedVoice = speechSynthesis
    .getVoices()
    .find((voice) => voice.name === "Google UK English Male");
};

// Speak function
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  if (selectedVoice) speech.voice = selectedVoice;
  speech.lang = "en-US";
  speech.pitch = 1;
  speech.rate = 1;
  speech.volume = 1;

  // Start speaking animation
  document.getElementById("voiceIndicator").classList.add("speaking");
  speech.onend = () => {
    document.getElementById("voiceIndicator").classList.remove("speaking");
  };

  window.speechSynthesis.speak(speech);
}

// Initialize Speech Recognition (only once)
function initSpeechRecognition() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.log("Speech Recognition not supported.");
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.onstart = () => console.log("🎙️ Voice recognition started...");
  recognition.onend = () => console.log("🛑 Voice recognition ended.");

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript.toLowerCase();
    console.log("User said:", transcript);

    document.getElementById("para").innerText = `You said: ${transcript}`;
    speak(`You said: ${transcript}`);

    const doctorInfo = document.getElementById("doctorInfo");
    const doctorList = document.getElementById("doctorList");
    let categoryFound = false;
    let doctorFound = false;

    // Handling Yes/No Confirmation
    if (selectedDoctor !== "") {
      if (
        transcript.includes("yes") ||
        transcript.includes("book") ||
        transcript.includes("confirm")
      ) {
        handleAppointmentBooking();
        return;
      }

      if (
        transcript.includes("no") ||
        transcript.includes("cancel") ||
        transcript.includes("change")
      ) {
        selectedDoctor = "";
        doctorInfo.innerText = "Okay, please say the doctor name again.";
        speak("Okay, please say the doctor name again.");
        return;
      }
    }

    // Check Doctor Category
    for (const category in doctorCategories) {
      if (transcript.includes(category)) {
        categoryFound = true;
        doctorInfo.innerText = "";
        doctorList.innerText = "Here are the doctors in " + category + ":";

        const doctors = doctorCategories[category];
        let listText = "";
        doctors.forEach((doctor, index) => {
          listText += `${index + 1}. ${doctor}\n`;
        });
        doctorList.innerText = listText;

        speak("Here are the doctors in " + category + ": " + listText);
        speak("Please say the name of the doctor.");

        selectedDoctor = "";
        break;
      }
    }

    // Check Specific Doctor
    if (!categoryFound) {
      for (const category in doctorCategories) {
        const doctors = doctorCategories[category];
        for (const doctor of doctors) {
          const doctorName = doctor.split(" - ")[0].toLowerCase();
          const normalizedTranscript = transcript
            .replace("dr", "")
            .replace(".", "")
            .trim();
          const normalizedDoctorName = doctorName
            .replace("dr.", "")
            .replace("dr", "")
            .trim();

          if (normalizedTranscript.includes(normalizedDoctorName)) {
            doctorFound = true;
            doctorInfo.innerText = doctor;
            speak(doctor);
            speak("Would you like to book an appointment?");
            selectedDoctor = doctor;

            return;
          }
        }
      }
    }

    if (!categoryFound && !doctorFound) {
      doctorInfo.innerText =
        "Sorry, I did not recognize that. Please try again.";
      speak("Sorry, I did not recognize that. Please try again.");
      doctorList.innerText = "";
    }
  };
}

// Toggle Mic (Button Click)
function toggleMic() {
  if (!recognition) return;

  if (!isListening) {
    recognition.start();
    isListening = true;
  } else {
    recognition.stop();
    isListening = false;
  }
}

// Booking Function
function handleAppointmentBooking() {
  if (selectedDoctor) {
    document.getElementById(
      "doctorInfo"
    ).innerText = `Appointment booked with ${selectedDoctor.split(" - ")[0]}.`;
    speak(
      `Your appointment has been booked with ${selectedDoctor.split(" - ")[0]}.`
    );
  }
}

// On Page Load (Only Speak, No Listening Yet)
window.onload = function () {
  document.getElementById("para").innerText = "Say a doctor category or name";
  speak(
    "Please choose a doctor category: Orthopedic Surgeon, Cardiologist, General Physician, Gynecologist"
  );

  initSpeechRecognition(); // ✅ Loads recognition but doesn't start it
};
