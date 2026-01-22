// Grab elements
const audio = document.getElementById("audio");
const playlistEl = document.getElementById("playlist");
const songTitle = document.getElementById("song-title");

// Your songs array (make sure file names are correct!)
const songs = [
    { name: "Song 1", file: "songs/song1.mp3" },
    { name: "Song 2", file: "songs/song2.mp3" },
    { name: "Song 3", file: "songs/song3.mp3" }
];

let currentSong = 0;

// Load playlist
songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.name;
    li.addEventListener("click", () => {
        playSong(index);
    });
    playlistEl.appendChild(li);
});

// Play selected song
function playSong(index) {
    currentSong = index;
    audio.src = songs[index].file; // make sure this path matches your files
    audio.load();
    audio.play().catch(err => console.log("Playback error:", err));
    songTitle.textContent = songs[index].name;
    updateActiveSong();
}

// Highlight active song
function updateActiveSong() {
    const items = playlistEl.querySelectorAll("li");
    items.forEach((item, i) => {
        item.classList.toggle("active", i === currentSong);
    });
}

// Auto play next song
audio.addEventListener("ended", () => {
    currentSong++;
    if (currentSong >= songs.length) currentSong = 0;
    playSong(currentSong);
});
