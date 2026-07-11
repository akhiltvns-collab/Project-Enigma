// Landing Page

const startBtn = document.getElementById("startBtn");

if(startBtn){

    startBtn.addEventListener("click", () => {

        document.body.style.opacity = "0";

        setTimeout(() => {

            window.location.href = "pages/intro.html";

        },1000);

    });

}



// Intro Page

// ---------------- LANDING PAGE ----------------



if (startBtn) {

    startBtn.addEventListener("click", () => {

        document.body.style.opacity = "0";

        setTimeout(() => {

            window.location.href = "pages/intro.html";

        }, 1000);

    });

}



// ---------------- INTRO PAGE ----------------

const bootText = document.getElementById("bootText");

if (bootText) {

    const messages = [

        "BOOTING ENIGMA OS...",
        "Loading Security Protocol...",
        "Scanning Memory...",
        "Searching Database...",
        "Identity Found...",
        "Access Denied.",
        "Who are you?"

    ];

    let messageIndex = 0;

    function typeWriter(text, i = 0) {

        if (i === 0)
            bootText.textContent = "";

        if (i < text.length) {

            bootText.textContent += text.charAt(i);

            setTimeout(() => {

                typeWriter(text, i + 1);

            }, 45);

        }
        else {

            setTimeout(nextMessage, 1200);

        }

    }

    function nextMessage() {

        messageIndex++;

        if (messageIndex < messages.length) {

            typeWriter(messages[messageIndex]);

        }

    }

    typeWriter(messages[0]);

}