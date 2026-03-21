export const hasSpeech = 'speechSynthesis' in window;

export function speakText(parts) {
  if (!hasSpeech) {
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(parts.join('. '));
  utterance.lang = 'hi-IN';
  utterance.rate = 0.82;
  utterance.pitch = 1.1;
  window.speechSynthesis.speak(utterance);
  return true;
}

export function audioLabel(isAvailable) {
  return isAvailable ? '🔊 Audio ready' : '🔇 Audio uses browser speech support';
}
