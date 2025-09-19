const textToType = "Countless goods that keeps the memory alive !";
const typingDelay = 70; // Adjust this value to control typing speed

let currentIndex = 0;
const typingText = document.getElementById('typing-text');
const typingCursor = document.getElementById('typing-cursor');

function typeText() {
  if (currentIndex < textToType.length) {
    typingText.textContent += textToType[currentIndex];
    currentIndex++;
    setTimeout(typeText, typingDelay);
  }
}

typeText();