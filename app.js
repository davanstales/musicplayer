const albums = [
  {
    key: "self-titled",
    title: "Twenty One Pilots",
    year: 2009,
    cover: "debut",
    accent: "#849ba2",
    soft: "#eff3f4",
    tracks: [
      "Implicit Demand for Proof",
      "Fall Away",
      "The Pantaloon",
      "Addict with a Pen",
      "Friend, Please",
      "March to the Sea",
      "Johnny Boy",
      "Oh, Ms. Believer",
      "Air Catcher",
      "Trapdoor",
      "A Car, a Torch, a Death",
      "Taxi Cab",
      "Before You Start Your Day",
      "Isle of Flightless Birds",
    ],
  },
  {
    key: "regional-at-best",
    title: "Regional at Best",
    year: 2011,
    cover: "regional",
    accent: "#d98556",
    soft: "#fcf2eb",
    tracks: [
      "Guns for Hands",
      "Holding On to You",
      "Ode to Sleep",
      "Slowtown",
      "Car Radio",
      "Forest",
      "Glowing Eyes",
      "Kitchen Sink",
      "Anathema",
      "Lovely",
      "Ruby",
      "Trees",
      "Be Concerned",
      "Clear",
    ],
  },
  {
    key: "vessel",
    title: "Vessel",
    year: 2013,
    cover: "vessel",
    accent: "#279fc2",
    soft: "#eaf8fc",
    tracks: [
      "Ode to Sleep",
      "Holding On to You",
      "Migraine",
      "House of Gold",
      "Car Radio",
      "Semi-Automatic",
      "Screen",
      "The Run and Go",
      "Fake You Out",
      "Guns for Hands",
      "Trees",
      "Truce",
    ],
  },
  {
    key: "blurryface",
    title: "Blurryface",
    year: 2015,
    cover: "blurryface",
    accent: "#c84a4a",
    soft: "#fcf0f0",
    tracks: [
      "Heavydirtysoul",
      "Stressed Out",
      "Ride",
      "Fairly Local",
      "Tear in My Heart",
      "Lane Boy",
      "The Judge",
      "Doubt",
      "Polarize",
      "We Don't Believe What's on TV",
      "Message Man",
      "Hometown",
      "Not Today",
      "Goner",
    ],
  },
  {
    key: "trench",
    title: "Trench",
    year: 2018,
    cover: "trench",
    accent: "#a99a24",
    soft: "#f7f6e8",
    tracks: [
      "Jumpsuit",
      "Levitate",
      "Morph",
      "My Blood",
      "Chlorine",
      "Smithereens",
      "Neon Gravestones",
      "The Hype",
      "Nico and the Niners",
      "Cut My Lip",
      "Bandito",
      "Pet Cheetah",
      "Legend",
      "Leave the City",
    ],
  },
  {
    key: "scaled-and-icy",
    title: "Scaled and Icy",
    year: 2021,
    cover: "scaled",
    accent: "#c96394",
    soft: "#fcf0f7",
    tracks: [
      "Good Day",
      "Choker",
      "Shy Away",
      "The Outside",
      "Saturday",
      "Never Take It",
      "Mulberry Street",
      "Formidable",
      "Bounce Man",
      "No Chances",
      "Redecorate",
    ],
  },
  {
    key: "clancy",
    title: "Clancy",
    year: 2024,
    cover: "clancy",
    accent: "#c96731",
    soft: "#fcf1e9",
    tracks: [
      "Overcompensate",
      "Next Semester",
      "Backslide",
      "Midwest Indigo",
      "Routines in the Night",
      "Vignette",
      "The Craving (Jenna's Version)",
      "Lavish",
      "Navigating",
      "Snap Back",
      "Oldies Station",
      "At the Risk of Feeling Dumb",
      "Paladin Strait",
    ],
  },
  {
    key: "breach",
    title: "Breach",
    year: 2025,
    cover: "breach",
    accent: "#32885f",
    soft: "#eaf8f1",
    tracks: [
      "City Walls",
      "RAWFEAR",
      "Drum Show",
      "Garbage",
      "The Contract",
      "Downstairs",
      "Robot Voices",
      "Center Mass",
      "Cottonwood",
      "One Way",
      "Days Lie Dormant",
      "Tally",
      "Intentions",
    ],
  },
];

const officialMusicVideos = Object.freeze({
  "guns for hands": "Pmv8aQKO6k0",
  "holding on to you": "ktBMxkLUIwY",
  "ode to sleep": "2OnO3UXFZdE",
  "car radio": "92XVwY54h5k",
  "house of gold": "mDyxykpYeu8",
  "stressed out": "pXRviuL6vMY",
  ride: "Pw-0pbY9JeU",
  "fairly local": "HDI9inno86U",
  "tear in my heart": "nky4me4NP70",
  "lane boy": "ywvRgGAd2XI",
  heavydirtysoul: "r_9Kf0D5BTs",
  jumpsuit: "UOUBW8bkjQ4",
  levitate: "uv_1AKKKJnk",
  "nico and the niners": "hMAPyGoqQVw",
  "my blood": "8mn-FFjIbo8",
  chlorine: "eJnQBXmZ7Ek",
  "the hype": "Io2hbcrAYBw",
  "shy away": "3sO-Y1Zbft4",
  choker: "2sBRnnnZyFw",
  saturday: "FiXVRdotCEk",
  "the outside": "eNcvblM8-_o",
  overcompensate: "53tgVlXBZVg",
  "next semester": "a5i-KdUQ47o",
  backslide: "YAmLMohrus4",
  navigating: "07YtBj3BEBQ",
  "routines in the night": "AupwoN8QvbU",
  "the craving (jenna's version)": "yN6OQncqqI0",
  "paladin strait": "mix9YfaaNa0",
  "the contract": "QZfH7cFp3Ys",
  "city walls": "5Ozjel72yjQ",
});

const albumGrid = document.querySelector("#album-grid");
const albumNav = document.querySelector("#album-nav");
const searchInput = document.querySelector("#search-input");
const searchEmpty = document.querySelector("#search-empty");
const selectedAlbumName = document.querySelector("#selected-album-name");
const selectedAlbumYear = document.querySelector("#selected-album-year");
const themeToggle = document.querySelector("#theme-toggle");
const songCount = document.querySelector("#song-count");
const songList = document.querySelector("#song-list");
const mobileAlbumSelect = document.querySelector("#mobile-album-select");
const searchResultsSection = document.querySelector("#search-results");
const searchResultsCount = document.querySelector("#search-results-count");
const searchResultsList = document.querySelector("#search-results-list");
const preferencesStorageKey = "vibeclancy.preferences";
const preferences = loadPreferences();

function loadPreferences() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(preferencesStorageKey) ?? "{}");
    return {
      albumKey: albums.some((album) => album.key === saved.albumKey) ? saved.albumKey : "breach",
      mode: saved.mode === "dark" ? "dark" : "light",
    };
  } catch (error) {
    console.error("Unable to load saved VibeClancy preferences.", error);
    return { albumKey: "breach", mode: "light" };
  }
}

let selectedAlbumKey = preferences.albumKey;

function applyAlbumTheme(album) {
  document.documentElement.style.setProperty("--album-accent", album.accent);
  document.documentElement.style.setProperty("--album-soft", album.soft);
}

function savePreferences() {
  try {
    window.localStorage.setItem(preferencesStorageKey, JSON.stringify({
      albumKey: selectedAlbumKey,
      mode: document.documentElement.dataset.mode,
    }));
  } catch (error) {
    console.error("Unable to save VibeClancy preferences.", error);
  }
}

function setColorMode(mode) {
  const isDark = mode === "dark";
  document.documentElement.dataset.mode = mode;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  document.querySelector("#theme-label").textContent = isDark ? "Light mode" : "Dark mode";
  document.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
}

function renderAlbums() {
  const query = searchInput.value.trim().toLowerCase();
  const matchingTracks = findTrackMatches(query);
  const filteredAlbums = albums.filter((album) =>
    `${album.title} ${album.year}`.toLowerCase().includes(query)
      || matchingTracks.some((track) => track.album.key === album.key),
  );

  albumGrid.innerHTML = filteredAlbums.map((album) => {
    const content = `<span class="album-art ${album.cover}" aria-hidden="true"><span>TWENTY ONE<br />PILOTS</span><strong>${album.title}</strong><small>${album.year}</small></span>
      <span class="album-card-copy"><strong>${album.title}</strong><span>${album.year} · Twenty One Pilots</span></span>`;

    const classes = ["album-card"];
    if (album.key === selectedAlbumKey) classes.push("selected");
    return `<button class="${classes.join(" ")}" type="button" data-album="${album.key}" aria-pressed="${album.key === selectedAlbumKey}">${content}</button>`;
  }).join("");
  searchEmpty.hidden = filteredAlbums.length !== 0;
  document.querySelector("#album-count").textContent = `${filteredAlbums.length} album${filteredAlbums.length === 1 ? "" : "s"}`;
}

function renderAlbumNavigation() {
  albumNav.innerHTML = albums.map((album) =>
    `<a class="nav-link playlist-link${album.key === selectedAlbumKey ? " active" : ""}" href="#discography" data-nav-album="${album.key}"><span class="playlist-dot dot-blue"></span><span>${album.title}</span></a>`,
  ).join("");
  mobileAlbumSelect.replaceChildren();
  albums.forEach((album) => {
    const option = document.createElement("option");
    option.value = album.key;
    option.textContent = album.title;
    mobileAlbumSelect.append(option);
  });
  mobileAlbumSelect.value = selectedAlbumKey;
}

function selectAlbum(key) {
  const album = albums.find((item) => item.key === key);
  if (!album) return;

  selectedAlbumKey = album.key;
  applyAlbumTheme(album);
  selectedAlbumName.textContent = album.title;
  selectedAlbumYear.textContent = `${album.year} · Twenty One Pilots`;
  renderAlbums();
  renderAlbumNavigation();
  renderSongs();
  savePreferences();
}

function findTrackMatches(query) {
  if (!query) return [];
  return albums.flatMap((album) =>
    album.tracks.flatMap((title, index) =>
      title.toLowerCase().includes(query) ? [{ album, title, index }] : [],
    ),
  );
}

function createSongRow(album, title, index, showAlbum = false) {
  const row = document.createElement("div");
  row.className = "song-row";
  row.setAttribute("role", "listitem");

  const number = document.createElement("span");
  number.className = "song-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const copy = document.createElement("div");
  copy.className = "song-copy";
  const name = document.createElement("span");
  name.className = "song-title";
  name.textContent = title;
  copy.append(name);
  if (showAlbum) {
    const albumLabel = document.createElement("span");
    albumLabel.className = "song-album";
    albumLabel.textContent = `${album.title} · ${album.year}`;
    copy.append(albumLabel);
  }

  const videoId = officialMusicVideos[title.toLowerCase()];
  const query = `Twenty One Pilots ${title} official music video`;
  const playLink = document.createElement("a");
  playLink.className = "song-play";
  playLink.href = videoId
    ? `https://www.youtube.com/watch?v=${videoId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  playLink.target = "_blank";
  playLink.rel = "noopener noreferrer";
  playLink.title = videoId ? "Watch the official video on YouTube" : "Search YouTube for the official video";
  playLink.setAttribute(
    "aria-label",
    `${videoId ? "Watch" : "Search for"} ${title} on YouTube (opens in a new tab)`,
  );

  const playIcon = document.createElement("span");
  playIcon.setAttribute("aria-hidden", "true");
  playIcon.textContent = "▶";
  playLink.append(playIcon);
  row.append(number, copy, playLink);
  return row;
}

function renderSongs() {
  const album = albums.find((item) => item.key === selectedAlbumKey);
  songCount.textContent = `${album.tracks.length} songs`;
  songList.replaceChildren();
  songList.scrollTop = 0;
  album.tracks.forEach((title, index) => {
    songList.append(createSongRow(album, title, index));
  });
}

function renderSearchResults() {
  const matches = findTrackMatches(searchInput.value.trim().toLowerCase());
  searchResultsList.replaceChildren();
  searchResultsSection.hidden = matches.length === 0;
  searchResultsCount.textContent = `${matches.length} song${matches.length === 1 ? "" : "s"}`;
  matches.forEach(({ album, title, index }) => {
    searchResultsList.append(createSongRow(album, title, index, true));
  });
}

albumGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-album]");
  if (card) selectAlbum(card.dataset.album);
});

albumNav.addEventListener("click", (event) => {
  const link = event.target.closest("[data-nav-album]");
  if (link) selectAlbum(link.dataset.navAlbum);
});

mobileAlbumSelect.addEventListener("change", () => selectAlbum(mobileAlbumSelect.value));
searchInput.addEventListener("input", () => {
  renderAlbums();
  renderSearchResults();
});
themeToggle.addEventListener("click", () => {
  setColorMode(document.documentElement.dataset.mode === "dark" ? "light" : "dark");
  savePreferences();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

const initialAlbum = albums.find((album) => album.key === selectedAlbumKey);
selectedAlbumName.textContent = initialAlbum.title;
selectedAlbumYear.textContent = `${initialAlbum.year} · Twenty One Pilots`;
applyAlbumTheme(initialAlbum);
setColorMode(preferences.mode);
renderAlbums();
renderAlbumNavigation();
renderSongs();
renderSearchResults();
