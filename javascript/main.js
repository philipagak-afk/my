/* =========================
   ELEMENTS
========================= */

const command =
    document.getElementById("command");

const output =
    document.getElementById("output");

const birthdayMessage =
    document.getElementById(
        "birthday-message"
    );

const celebrateBtn =
    document.getElementById(
        "celebrate-btn"
    );

const music =
    document.getElementById(
        "birthday-music"
    );

const musicBtn =
    document.getElementById(
        "music-btn"
    );


/* =========================
   COMMAND
========================= */

const commandText =
    "npm run celebrate";

let commandIndex = 0;


/* =========================
   TYPE COMMAND
========================= */

function typeCommand() {

    if (
        commandIndex <
        commandText.length
    ) {

        command.textContent +=
            commandText.charAt(
                commandIndex
            );

        commandIndex++;

        setTimeout(
            typeCommand,
            80
        );

    } else {

        setTimeout(
            startLoading,
            500
        );

    }

}


/* =========================
   LOADING
========================= */

function startLoading() {

    const loadingText =
        document.createElement(
            "div"
        );

    loadingText.classList.add(
        "loading-text"
    );

    loadingText.textContent =
        "Loading birthday...";

    output.appendChild(
        loadingText
    );


    const progressContainer =
        document.createElement(
            "div"
        );

    progressContainer.classList.add(
        "progress-container"
    );

    output.appendChild(
        progressContainer
    );


    let percentage = 0;


    const loading =
        setInterval(function () {

            percentage += 5;


            const totalBlocks = 20;

            const filledBlocks =
                Math.floor(
                    percentage / 5
                );

            const emptyBlocks =
                totalBlocks -
                filledBlocks;


            progressContainer.textContent =
                "█".repeat(
                    filledBlocks
                ) +
                "░".repeat(
                    emptyBlocks
                ) +
                ` ${percentage}%`;


            if (
                percentage >= 100
            ) {

                clearInterval(
                    loading
                );


                setTimeout(
                    showBirthday,
                    700
                );

            }

        }, 100);

}


/* =========================
   SHOW BIRTHDAY
========================= */

function showBirthday() {

    birthdayMessage.style.display =
        "block";


    createConfetti();

}


/* =========================
   CONFETTI
========================= */

function createConfetti() {

    const symbols = [
        "🎉",
        "🎊",
        "✨",
        "🎈",
        "🎂"
    ];


    for (
        let i = 0;
        i < 100;
        i++
    ) {

        const confetti =
            document.createElement(
                "div"
            );


        confetti.classList.add(
            "confetti"
        );


        confetti.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        confetti.style.left =
            Math.random() * 100 +
            "vw";


        confetti.style.fontSize =
            Math.random() * 18 +
            10 +
            "px";


        confetti.style.animationDuration =
            Math.random() * 3 +
            2 +
            "s";


        confetti.style.animationDelay =
            Math.random() * 1.5 +
            "s";


        document.body.appendChild(
            confetti
        );


        setTimeout(
            function () {

                confetti.remove();

            },
            6000
        );

    }

}


/* =========================
   CELEBRATE BUTTON
========================= */

celebrateBtn.addEventListener(
    "click",
    function () {

        createConfetti();


        celebrateBtn.textContent =
            "$ celebration complete ✓";


        setTimeout(
            function () {

                celebrateBtn.textContent =
                    "$ celebrate";

            },
            2500
        );

    }
);


/* =========================
   MUSIC
========================= */

let musicPlaying = false;


musicBtn.addEventListener(
    "click",
    function () {

        if (!musicPlaying) {

            music.play()
                .then(function () {

                    musicPlaying =
                        true;

                    musicBtn.textContent =
                        "🔊 Music On";

                })
                .catch(function () {

                    musicBtn.textContent =
                        "⚠️ Add audio";

                });

        } else {

            music.pause();

            musicPlaying =
                false;

            musicBtn.textContent =
                "🎵 Music";

        }

    }
);


/* =========================
   START
========================= */

typeCommand();