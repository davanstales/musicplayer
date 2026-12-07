const tracks = [
  {
    title: "Ocean Eyes",
    artist: "The Blue Notes",
    mood: "Feel-good",
    category: "upbeat",
    duration: "3:24",
    art: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=120&q=80",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    title: "Slow Morning",
    artist: "June Wilder",
    mood: "Easy listening",
    category: "chill",
    duration: "4:12",
    art: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=120&q=80",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    title: "Somewhere, Softly",
    artist: "Milo & The Sea",
    mood: "Dreamy",
    category: "chill",
    duration: "3:48",
    art: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=120&q=80",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    title: "Sunroom",
    artist: "Paloma Day",
    mood: "Good energy",
    category: "upbeat",
    duration: "3:06",
    art: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=120&q=80",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    title: "Blue Hour",
    artist: "Northbound",
    mood: "Laid-back",
    category: "chill",
    duration: "4:01",
    art: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=120&q=80",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
];

const audio = document.querySelector("#audio-player");
const trackContainer = document.querySelector("#tracks");
const searchInput = document.querySelector("#search-input");
const searchEmpty = document.querySelector("#search-empty");
const playButton = document.querySelector("#main-play-button");
const progressSlider = document.querySelector("#progress-slider");
const currentTimeLabel = document.querySelector("#current-time");
const durationLabel = document.querySelector("#duration");
let currentTrack = -1;
let visibleTracks = tracks.map((_, index) => index);
let isShuffle = false;
let isRepeat = false;

function renderTracks() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedFilter = document.querySelector(".filter-chip.selected")?.dataset.filter ?? "all";
  visibleTracks = tracks
    .map((track, index) => ({ track, index }))
    .filter(({ track }) => {
      const matchesSearch = `${track.title} ${track.artist} ${track.mood}`.toLowerCase().includes(query);
      return matchesSearch && (selectedFilter === "all" || track.category === selectedFilter);
    })
    .map(({ index }) => index);

  trackContainer.innerHTML = visibleTracks.map((index) => {
    const track = tracks[index];
    const playing = index === currentTrack && !audio.paused;
    return `<button class="track-row${playing ? " is-playing" : ""}" type="button" data-track="${index}" aria-label="${playing ? "Pause" : "Play"} ${track.title} by ${track.artist}">
      <span class="track-index">${playing ? "♫" : String(index + 1).padStart(2, "0")}</span>
      <span class="track-title-wrap"><img class="track-art" src="${track.art}" alt="" /><span class="track-title-copy"><strong>${track.title}</strong><span>${track.artist}</span></span></span>
      <span class="track-mood">${track.mood}</span><span class="track-duration">${track.duration}</span><span class="track-row-play" aria-hidden="true">${playing ? "Ⅱ" : "▶"}</span>
    </button>`;
  }).join("");
  searchEmpty.hidden = visibleTracks.length !== 0;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

async function playTrack(index) {
  if (index < 0 || index >= tracks.length) return;
  if (index !== currentTrack) {
    currentTrack = index;
    const track = tracks[index];
    audio.src = track.audio;
    document.querySelector("#player-art").src = track.art;
    document.querySelector("#player-title").textContent = track.title;
    document.querySelector("#player-artist").textContent = track.artist;
    durationLabel.textContent = track.duration;
    progressSlider.value = "0";
  }
  try {
    await audio.play();
    playButton.textContent = "Ⅱ";
    playButton.setAttribute("aria-label", "Pause");
  } catch (error) {
    playButton.textContent = "▶";
    playButton.setAttribute("aria-label", "Play");
    console.error("Unable to play this track:", error);
  }
  renderTracks();
}

function pauseTrack() {
  audio.pause();
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Play");
  renderTracks();
}

function nextTrack() {
  if (!tracks.length) return;
  let next = currentTrack < 0 ? 0 : (currentTrack + 1) % tracks.length;
  if (isShuffle && tracks.length > 1) {
    do { next = Math.floor(Math.random() * tracks.length); } while (next === currentTrack);
  }
  playTrack(next);
}

trackContainer.addEventListener("click", (event) => {
  const row = event.target.closest("[data-track]");
  if (!row) return;
  const index = Number(row.dataset.track);
  if (index === currentTrack && !audio.paused) pauseTrack();
  else playTrack(index);
});

document.querySelectorAll("[data-play]").forEach((button) => {
  button.addEventListener("click", () => playTrack(Number(button.dataset.play)));
});
document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-chip.selected")?.classList.remove("selected");
    button.classList.add("selected");
    renderTracks();
  });
});
document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" }));
});
searchInput.addEventListener("input", renderTracks);
playButton.addEventListener("click", () => {
  if (currentTrack < 0) playTrack(0);
  else if (audio.paused) playTrack(currentTrack);
  else pauseTrack();
});
document.querySelector("#next-button").addEventListener("click", nextTrack);
document.querySelector("#previous-button").addEventListener("click", () => {
  if (audio.currentTime > 3) audio.currentTime = 0;
  else playTrack(currentTrack <= 0 ? tracks.length - 1 : currentTrack - 1);
});
document.querySelector("#shuffle-button").addEventListener("click", (event) => {
  isShuffle = !isShuffle;
  event.currentTarget.classList.toggle("enabled", isShuffle);
});
document.querySelector("#repeat-button").addEventListener("click", (event) => {
  isRepeat = !isRepeat;
  audio.loop = isRepeat;
  event.currentTarget.classList.toggle("enabled", isRepeat);
});
document.querySelector("#volume-slider").addEventListener("input", (event) => {
  audio.volume = Number(event.target.value) / 100;
});
document.querySelector("#like-button").addEventListener("click", (event) => {
  const liked = event.currentTarget.classList.toggle("liked");
  event.currentTarget.textContent = liked ? "♥" : "♡";
  event.currentTarget.setAttribute("aria-label", liked ? "Remove saved song" : "Save song");
});
document.querySelector("#mix-button").addEventListener("click", () => {
  const first = Math.floor(Math.random() * tracks.length);
  playTrack(first);
});
document.querySelector(".add-playlist").addEventListener("click", () => {
  const name = window.prompt("What would you like to call your playlist?");
  if (!name?.trim()) return;
  const link = document.createElement("a");
  link.className = "nav-link playlist-link";
  link.href = "#your-library";
  link.innerHTML = '<span class="playlist-dot dot-blue"></span><span></span>';
  link.querySelector("span:last-child").textContent = name.trim();
  document.querySelector(".playlist-label").after(link);
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  progressSlider.value = String((audio.currentTime / audio.duration) * 100);
  currentTimeLabel.textContent = formatTime(audio.currentTime);
  durationLabel.textContent = formatTime(audio.duration);
});
progressSlider.addEventListener("input", () => {
  if (audio.duration) audio.currentTime = (Number(progressSlider.value) / 100) * audio.duration;
});
audio.addEventListener("ended", () => {
  if (!isRepeat) nextTrack();
});
audio.addEventListener("pause", () => {
  if (audio.ended) return;
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Play");
  renderTracks();
});
audio.volume = 0.7;
renderTracks();
