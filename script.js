const birthdayAudio = document.getElementById("birthday-audio");
if (birthdayAudio) {
    birthdayAudio.play().catch(() => {
        const start = (event) => {
            document.removeEventListener("pointerdown", start);
            document.removeEventListener("keydown", start);
            if (event.target !== birthdayAudio) birthdayAudio.play().catch(() => {});
            };
            document.addEventListener("pointerdown", start, { once: true });
            document.addEventListener("keydown", start, { once: true });
            });
            }
        