


const song = document.getElementById("song");
const cassette = document.getElementById("cassette");
const musicText = document.getElementById("musicText");

// Ambil posisi lagu sebelumnya
if (song) {
    song.addEventListener("loadedmetadata", () => {
        const savedTime = Number(localStorage.getItem("musicTime")) || 0;

        if (savedTime < song.duration) {
            song.currentTime = savedTime;
        }

        song.play().then(() => {
            cassette?.classList.add("playing");
            if (musicText) musicText.innerText = "now playing";
        }).catch(() => {});
    });

    // Simpan posisi lagu
    song.addEventListener("timeupdate", () => {
        localStorage.setItem("musicTime", song.currentTime);
    });
}

function playSong() {
    if (song.paused) {
        song.play().then(() => {
            cassette.classList.add("playing");
            musicText.innerText = "now playing";
        });
    } else {
        song.pause();
        cassette.classList.remove("playing");
        musicText.innerText = "click to play";
    }
}

function openGift(type) {
    const popup = document.getElementById("popup");
    const content = document.getElementById("popupContent");

    const images = {
        photo: "photocard.jpg",
        letter: "letter.png"
    };

    content.innerHTML = `
        <img src="${images[type]}" alt="">
    `;

    popup.style.display = "flex";
}

function closeGift() {
    document.getElementById("popup").style.display = "none";
}

function nextPage() {
    window.location.href = "page3.html";
}

document.getElementById("popup").addEventListener("click", function(event) {
    if (event.target === this) {
        closeGift();
    }
});
