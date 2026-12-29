let speechEnabled = true;

export function setSpeechEnabled(enabled: boolean) {
  speechEnabled = enabled;
  if (!enabled) stopSpeaking();
}

export function isSpeechEnabled() {
  return speechEnabled;
}

export function stopSpeaking() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
}

export function speakSwedish(text: string, force = false) {
  if ((!speechEnabled && !force) || typeof window === "undefined" || !window.speechSynthesis) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "sv-SE";
  utterance.rate = 0.95;

  const voices = window.speechSynthesis.getVoices();
  const swedish = voices.find((voice) => voice.lang.toLowerCase().startsWith("sv"));
  if (swedish) utterance.voice = swedish;

  window.speechSynthesis.speak(utterance);
}

export function pauseSpeaking(shouldPause: boolean) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  if (shouldPause) window.speechSynthesis.pause();
  else window.speechSynthesis.resume();
}
