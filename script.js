let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let voice = document.querySelector("#voice")


function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1
    text_speak.pitch = 1
    text_speak.volume = 1
    text_speak.lang = "mr-IN"
    window.speechSynthesis.speak(text_speak)
}

function wishMe() {
    let day = new Date()
    let hours = day.getHours()
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir")
    }
    else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon Sir")
    }
    else {
        speak("Good Evening Sir")
    }
}

// window.addEventListener('load', () => {
//     wishMe()
// })

let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
let Recognition = new speechRecognition()
Recognition.onresult = (event) => {
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText = transcript
    takeCommand(transcript.toLowerCase())
}

btn.addEventListener('click', () => {
    Recognition.start()
    btn.style.display = "none"
    voice.style.display = "block"
})

function takeCommand(message) {
    btn.style.display = "flex"
    voice.style.display = "none"
    if (message.includes("hello") || message.includes("hey")) {
        speak("Hello how are you?")
    }
    else if (message.includes("who are you")) {
        speak("I am karbhari, a virtual assistent, created by Siddhesh sir")
    }
    else if (message.includes("open youtube")) {
        speak("opening youtube...")
        window.open("https://www.youtube.com/", "_blank")
    }
    else if (message.includes("open clculator")) {
        speak("opening calculator")
        window.open("calculator://")
    }
    else if (message.includes("time")) {
        let time = new Date().toLocaleString("mr-IN", { hour: "numeric", minute: "numeric" });
        speak(time);
    }

    else {
        let finaltext = "this is what i found on internet" + message.replace("karbhari", "")
        speak(finaltext)
        window.open(`https://www.google.com/search?q=${message.replace("karbhari", "")}`, "_blank")
    }
}