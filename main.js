const textInput = document.getElementById("text");
const voiceSelect = document.getElementById("voices");

function loadVoices() {
  let voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = "";
  voices.forEach((voice, i) => {
    let option = document.createElement("option");
    option.value = i;
    option.textContent = voice.name + " (" + voice.lang + ")";
    voiceSelect.appendChild(option);
  });
}

function speak() {
  let text = textInput.value;
  if (!text) {
    alert("Введите текст!");
    return;
  }

  let utterance = new SpeechSynthesisUtterance(text);
  let voices = speechSynthesis.getVoices();
  let selectedVoice = voices[voiceSelect.value];
  utterance.voice = selectedVoice;

  speechSynthesis.speak(utterance);
}

speechSynthesis.onvoiceschanged = loadVoices;