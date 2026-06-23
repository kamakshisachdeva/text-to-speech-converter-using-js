const textMessage = document.getElementById("text-message");
const convertBtn = document.getElementById("convert-btn");
//const wordCount =  document.getElementById("word-count");
const characterCount = document.getElementById("character-count");

speechSynthesis.onvoiceschanged = () => {
  const voices = speechSynthesis.getVoices();

  voices.forEach(()=>{null}); // voices array contains all browser speech voices
};

convertBtn.addEventListener("click", () => {

  const speechSynth = window.speechSynthesis; // browser's build in speech engine
  const enteredText = textMessage.value.trim(); // trim() removes extra spaces
  //const error = document.querySelector('.error-para');


  if(!speechSynth.speaking && !enteredText.length) {
    alert("Enter some text!");
  }

  if(!speechSynth.speaking && enteredText.length) {
    const newUtter = new SpeechSynthesisUtterance(enteredText);

    const voices = speechSynthesis.getVoices();
    newUtter.voice = voices.find(
      voice => voice.name.includes("Zira")
    );
    speechSynth.speak(newUtter);

  }
});


textMessage.addEventListener("input", () => {
  
  let chCount = textMessage.value.length;
  characterCount.textContent = `Characters: ${chCount}`;
  /*
  let text = textMessage.value.trim();
  let count = text === "" ? 0 : text.split(/\s+/).length;
  wordCount.textContent = `Words(${count}/1000)`;
  */
})