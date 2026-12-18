const games = [
  { title: "Science Sprint", category: "Science", level: "Easy", players: "2.4k", art: "art-purple", mascot: "🔬" },
  { title: "Math Mayhem", category: "Math", level: "Medium", players: "1.8k", art: "art-blue", mascot: "π" },
  { title: "History Heroes", category: "History", level: "Medium", players: "956", art: "art-orange", mascot: "🏛" },
  { title: "World Wonders", category: "Popular", level: "Easy", players: "3.1k", art: "art-green", mascot: "🌍" },
  { title: "Space Explorers", category: "Science", level: "Hard", players: "724", art: "art-pink", mascot: "🚀" },
  { title: "Number Ninja", category: "Math", level: "Hard", players: "1.2k", art: "art-yellow", mascot: "7" }
];

const questionBank = [
  { q: "Which planet is known as the Red Planet?", a: ["Venus", "Mars", "Jupiter", "Mercury"], correct: 1, difficulty: "Easy" },
  { q: "What is 12 × 8?", a: ["86", "96", "108", "88"], correct: 1, difficulty: "Easy" },
  { q: "Which element has the symbol O?", a: ["Gold", "Oxygen", "Silver", "Iron"], correct: 1, difficulty: "Medium" },
  { q: "Who was the first person to walk on the Moon?", a: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], correct: 2, difficulty: "Medium" },
  { q: "What is the largest ocean on Earth?", a: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3, difficulty: "Easy" },
  { q: "What is the value of π rounded to two decimal places?", a: ["3.12", "3.14", "3.16", "3.18"], correct: 1, difficulty: "Medium" },
  { q: "Which continent is the Sahara Desert in?", a: ["Asia", "Africa", "Australia", "South America"], correct: 1, difficulty: "Easy" },
  { q: "How many sides does a hexagon have?", a: ["5", "6", "7", "8"], correct: 1, difficulty: "Easy" }
];

const cosmetics = [
  { id: "skin-basic", type: "skin", name: "Sunny", emoji: "😎", creature: "round", color: "#ffc83d", rarity: "Common", price: 0 },
  { id: "skin-berry", type: "skin", name: "Berry Buddy", emoji: "🍓", creature: "berry", color: "#fb7185", rarity: "Common", price: 300 },
  { id: "skin-orbit", type: "skin", name: "Orbit", emoji: "👾", creature: "space", color: "#8974f4", rarity: "Rare", price: 450 },
  { id: "skin-frost", type: "skin", name: "Frostbyte", emoji: "🐧", creature: "round", color: "#70c7ee", rarity: "Epic", price: 700 },
  { id: "skin-fox", type: "skin", name: "Ember Fox", emoji: "🦊", creature: "fox", color: "#fa9860", rarity: "Rare", price: 500 },
  { id: "skin-mossbit", type: "skin", name: "Mossbit", emoji: "🐸", creature: "frog", color: "#58c78b", rarity: "Common", price: 320 },
  { id: "skin-capling", type: "skin", name: "Capling", emoji: "🍄", creature: "mushroom", color: "#f47a76", rarity: "Rare", price: 470 },
  { id: "skin-comet-cat", type: "skin", name: "Comet Cat", emoji: "🐱", creature: "cat", color: "#9584f4", rarity: "Rare", price: 480 },
  { id: "skin-starbug", type: "skin", name: "Starbug", emoji: "🪲", creature: "bug", color: "#63c9ad", rarity: "Epic", price: 690 },
  { id: "skin-reef-buddy", type: "skin", name: "Reef Buddy", emoji: "🐙", creature: "octopus", color: "#72c9e8", rarity: "Common", price: 330 },
  { id: "skin-koi-skip", type: "skin", name: "Koi Skip", emoji: "🐠", creature: "fish", color: "#ff9c6e", rarity: "Epic", price: 720 },
  { id: "skin-cloud-lamb", type: "skin", name: "Cloud Lamb", emoji: "🐑", creature: "lamb", color: "#b9c9f3", rarity: "Common", price: 340 },
  { id: "skin-sun-moth", type: "skin", name: "Sun Moth", emoji: "🦋", creature: "moth", color: "#f4a8cf", rarity: "Rare", price: 490 },
  { id: "clothes-hoodie", type: "clothes", name: "Cozy Hoodie", emoji: "🧥", color: "#8a75ef", rarity: "Common", price: 0 },
  { id: "clothes-cape", type: "clothes", name: "Hero Cape", emoji: "🦸", color: "#ed6b78", rarity: "Rare", price: 380 },
  { id: "clothes-crown", type: "clothes", name: "Tiny Crown", emoji: "👑", color: "#ffcb4b", rarity: "Epic", price: 650 },
  { id: "clothes-glasses", type: "clothes", name: "Star Specs", emoji: "🥽", color: "#56b9aa", rarity: "Common", price: 260 },
  { id: "clothes-leaf-cape", type: "clothes", name: "Leaf Cape", emoji: "🍃", color: "#80c988", rarity: "Rare", price: 360 },
  { id: "clothes-comet-scarf", type: "clothes", name: "Comet Scarf", emoji: "🧣", color: "#8475e9", rarity: "Rare", price: 390 },
  { id: "clothes-tide-jacket", type: "clothes", name: "Tide Jacket", emoji: "🧥", color: "#52a9cf", rarity: "Rare", price: 370 },
  { id: "clothes-cloud-cape", type: "clothes", name: "Cloud Cape", emoji: "☁️", color: "#b9c9f3", rarity: "Epic", price: 620 },
  { id: "tag-rookie", type: "tag", name: "Rookie", emoji: "✦", color: "#8a75ef", rarity: "Common", price: 0 },
  { id: "tag-brainiac", type: "tag", name: "Brainiac", emoji: "🧠", color: "#f08c62", rarity: "Rare", price: 320 },
  { id: "tag-stargazer", type: "tag", name: "Stargazer", emoji: "🌟", color: "#6498ed", rarity: "Epic", price: 540 },
  { id: "tag-speedy", type: "tag", name: "Speedy", emoji: "⚡", color: "#41b99a", rarity: "Common", price: 240 },
  { id: "tag-garden-guide", type: "tag", name: "Garden Guide", emoji: "🌱", color: "#58ae75", rarity: "Common", price: 260 },
  { id: "tag-comet-chaser", type: "tag", name: "Comet Chaser", emoji: "☄️", color: "#8974f4", rarity: "Rare", price: 350 },
  { id: "tag-tide-rider", type: "tag", name: "Tide Rider", emoji: "🐚", color: "#4b9fc5", rarity: "Common", price: 280 },
  { id: "tag-sky-drifter", type: "tag", name: "Sky Drifter", emoji: "🌤️", color: "#788fc9", rarity: "Rare", price: 370 },
  { id: "nameplate-mint", type: "nameplate", name: "Mint Pop", emoji: "▰", color: "#45bca6", rarity: "Common", price: 0 },
  { id: "nameplate-sunset", type: "nameplate", name: "Sunset Glow", emoji: "▰", color: "#ef8b67", rarity: "Rare", price: 350 },
  { id: "nameplate-night", type: "nameplate", name: "Midnight Sky", emoji: "▰", color: "#6357b8", rarity: "Epic", price: 580 },
  { id: "nameplate-meadow", type: "nameplate", name: "Meadow Patch", emoji: "▰", color: "#62b97e", rarity: "Common", price: 250 },
  { id: "nameplate-starlight", type: "nameplate", name: "Starlight Trail", emoji: "▰", color: "#7969d7", rarity: "Epic", price: 590 },
  { id: "nameplate-seaglass", type: "nameplate", name: "Seaglass", emoji: "▰", color: "#48a9c2", rarity: "Rare", price: 390 },
  { id: "nameplate-daydream", type: "nameplate", name: "Daydream", emoji: "▰", color: "#8c9fde", rarity: "Common", price: 300 }
];

const lootBoxes = [
  {
    id: "meadow",
    name: "Meadow Pals",
    theme: "WOODLAND COLLECTION",
    icon: "🌼",
    cost: 250,
    art: "crate-meadow",
    description: "Meet tiny garden buddies and gather leafy accessories.",
    itemIds: ["skin-mossbit", "skin-capling", "skin-berry", "skin-fox", "clothes-leaf-cape", "tag-garden-guide", "nameplate-meadow"]
  },
  {
    id: "starlight",
    name: "Starlight Crew",
    theme: "COSMIC COLLECTION",
    icon: "🪐",
    cost: 450,
    premium: true,
    art: "crate-starlight",
    description: "Cosmic critters, comet gear, and glowing nameplates.",
    itemIds: ["skin-comet-cat", "skin-starbug", "skin-orbit", "clothes-comet-scarf", "tag-comet-chaser", "nameplate-starlight"]
  },
  {
    id: "seaglass",
    name: "Tidepool Treasures",
    theme: "OCEAN COLLECTION",
    icon: "🐚",
    cost: 350,
    art: "crate-seaglass",
    description: "A splashy collection of reef friends and sea-glass style.",
    itemIds: ["skin-reef-buddy", "skin-koi-skip", "clothes-tide-jacket", "tag-tide-rider", "nameplate-seaglass"]
  },
  {
    id: "daydream",
    name: "Cloud Nine",
    theme: "SKY COLLECTION",
    icon: "☁️",
    cost: 400,
    art: "crate-daydream",
    description: "Soft sky friends and floaty outfits for daydreamers.",
    itemIds: ["skin-cloud-lamb", "skin-sun-moth", "clothes-cloud-cape", "tag-sky-drifter", "nameplate-daydream"]
  }
];

const modes = {
  classic: { name: "Classic Quiz", seconds: 20, questionCount: 5 },
  rush: { name: "Brain Rush", seconds: 10, questionCount: 5 },
  survival: { name: "Survival", seconds: 20, questionCount: questionBank.length }
};

const defaultState = {
  coins: 1250,
  name: "Quiz Champ",
  owned: ["skin-basic", "clothes-hoodie", "tag-rookie", "nameplate-mint"],
  equipped: { skin: "skin-basic", clothes: "clothes-hoodie", tag: "tag-rookie", nameplate: "nameplate-mint" }
};

const typeLabels = { skin: "Skins", clothes: "Clothes", tag: "Tags", nameplate: "Nameplates" };
const typeSingular = { skin: "Skin", clothes: "Clothing", tag: "Tag", nameplate: "Nameplate" };
const rarityClass = { Common: "rarity-common", Rare: "rarity-rare", Epic: "rarity-epic" };
const supabaseConfig = window.KINGKIT_SUPABASE;
const lobbyView = document.querySelector("#lobbyView");
const gameView = document.querySelector("#gameView");
const resultsView = document.querySelector("#resultsView");
const shopView = document.querySelector("#shopView");
const lockerView = document.querySelector("#lockerView");
const gameGrid = document.querySelector("#gameGrid");
const toast = document.querySelector("#toast");

let state = loadState();
let activePage = "lobbyView";
let activeGame = games[0];
let selectedMode = "classic";
let botCount = 3;
let lockerType = "skin";
let currentQuestions = [];
let currentIndex = 0;
let answeredCount = 0;
let correctAnswers = 0;
let earnedCoins = 0;
let survivalMisses = 0;
let timerId = null;
let timeLeft = 20;
let soundEnabled = true;
let toastTimeout = null;
let accountMode = "signin";
let authSession = loadAuthSession();
let cloudProfile = null;
let isOwner = false;
let ownerFreeBoxes = false;
let ownerStatusReady = false;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem("brainrush-save"));
    if (!saved || typeof saved !== "object") return structuredClone(defaultState);
    const owned = Array.isArray(saved.owned) ? saved.owned.filter(id => cosmetics.some(item => item.id === id)) : defaultState.owned;
    const equipped = { ...defaultState.equipped };
    for (const type of Object.keys(equipped)) {
      if (owned.includes(saved.equipped?.[type]) && cosmetics.find(item => item.id === saved.equipped[type])?.type === type) {
        equipped[type] = saved.equipped[type];
      }
    }
    return {
      coins: Number.isSafeInteger(saved.coins) && saved.coins >= 0 ? saved.coins : defaultState.coins,
      name: typeof saved.name === "string" ? saved.name.slice(0, 18) : defaultState.name,
      owned: [...new Set([...defaultState.owned, ...owned])],
      equipped
    };
  } catch (error) {
    console.warn("Could not load the saved KingKit collection.", error);
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem("brainrush-save", JSON.stringify(state));
  } catch (error) {
    console.error("Could not save your KingKit progress.", error);
    showToast("Progress could not be saved in this browser.");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2300);
}

function loadAuthSession() {
  try {
    const saved = JSON.parse(localStorage.getItem("kingkit-auth-session"));
    if (saved?.access_token && saved?.user?.id) return saved;
  } catch (error) {
    console.warn("Could not restore the KingKit sign-in session.", error);
  }
  return null;
}

function saveAuthSession(session) {
  authSession = session;
  try {
    if (session) localStorage.setItem("kingkit-auth-session", JSON.stringify(session));
    else localStorage.removeItem("kingkit-auth-session");
  } catch (error) {
    console.error("Could not save the sign-in session in this browser.", error);
  }
}

async function supabaseRequest(path, { method = "GET", body, accessToken } = {}) {
  if (!supabaseConfig?.url || !supabaseConfig?.publishableKey) {
    throw new Error("Supabase is not configured for this site.");
  }
  const headers = {
    apikey: supabaseConfig.publishableKey,
    Accept: "application/json"
  };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const response = await fetch(`${supabaseConfig.url}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const responseText = await response.text();
  let result = null;
  if (responseText) {
    try { result = JSON.parse(responseText); }
    catch { result = { message: responseText }; }
  }
  if (!response.ok) {
    throw new Error(result?.msg || result?.message || result?.error_description || result?.error || "Supabase request failed.");
  }
  return result;
}

async function getValidSession() {
  if (!authSession?.access_token) return null;
  const expiresAt = Number(authSession.expires_at || 0);
  if (!expiresAt || expiresAt > Math.floor(Date.now() / 1000) + 60) return authSession;
  if (!authSession.refresh_token) {
    saveAuthSession(null);
    return null;
  }
  try {
    const refreshed = await supabaseRequest("/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      body: { refresh_token: authSession.refresh_token }
    });
    const session = {
      ...refreshed,
      expires_at: refreshed.expires_at || Math.floor(Date.now() / 1000) + refreshed.expires_in,
      user: refreshed.user || authSession.user
    };
    saveAuthSession(session);
    return session;
  } catch (error) {
    saveAuthSession(null);
    throw error;
  }
}

function setAccountStatus(message, isError = false) {
  const status = document.querySelector("#accountStatus");
  status.textContent = message;
  status.classList.toggle("error", isError);
}

function showAccountMode(mode) {
  accountMode = mode;
  const creating = mode === "signup";
  document.querySelector("#accountTitle").textContent = creating ? "Create your account" : "Sign in to KingKit";
  document.querySelector("#accountSubmit").textContent = creating ? "Create account" : "Sign in";
  document.querySelector("#usernameField").hidden = !creating;
  document.querySelector("#accountUsername").required = creating;
  document.querySelector("#accountPassword").autocomplete = creating ? "new-password" : "current-password";
  document.querySelector("#accountSwitch").textContent = creating ? "Already have an account? Sign in" : "New here? Create an account";
  setAccountStatus("");
}

async function loadCloudProfile(session) {
  const profiles = await supabaseRequest(
    `/rest/v1/profiles?select=id,username,coins,crate_credits&id=eq.${encodeURIComponent(session.user.id)}`,
    { accessToken: session.access_token }
  );
  cloudProfile = profiles?.[0] || null;
  if (!cloudProfile) throw new Error("Your KingKit profile is not ready yet. Confirm your email, then sign in again.");

  state.coins = Number(cloudProfile.coins);
  saveState();
  renderAccount();
  try {
    const result = await supabaseRequest("/functions/v1/owner-command", {
      method: "POST",
      accessToken: session.access_token,
      body: { action: "status" }
    });
    isOwner = result.isOwner === true;
    ownerFreeBoxes = isOwner && result.ownerFreeBoxes === true;
    ownerStatusReady = true;
  } catch (error) {
    isOwner = false;
    ownerFreeBoxes = false;
    ownerStatusReady = false;
    console.warn("KingKit owner tools are not available yet.", error);
  }
  renderShop();
}

async function openAccount() {
  document.querySelector("#accountModal").hidden = false;
  document.querySelector("#closeAccount").focus();
  setAccountStatus("");
  try {
    const session = await getValidSession();
    if (!session) {
      cloudProfile = null;
      isOwner = false;
      ownerFreeBoxes = false;
      ownerStatusReady = false;
      document.querySelector("#accountSignedOut").hidden = false;
      document.querySelector("#accountSignedIn").hidden = true;
      showAccountMode(accountMode);
      return;
    }
    await loadCloudProfile(session);
    document.querySelector("#accountSignedOut").hidden = true;
    document.querySelector("#accountSignedIn").hidden = false;
    document.querySelector("#signedInEmail").textContent = session.user.email || "Signed in";
    document.querySelector("#signedInProfile").textContent = `@${cloudProfile.username} · ${Number(cloudProfile.coins).toLocaleString()} coins · ${cloudProfile.crate_credits} crate credits`;
    document.querySelector("#ownerTools").hidden = !isOwner;
    setAccountStatus(isOwner
      ? "Owner access verified."
      : ownerStatusReady ? "Account connected." : "Account connected. Owner tools need Supabase setup.");
  } catch (error) {
    setAccountStatus(error.message, true);
    if (authSession) {
      document.querySelector("#accountSignedOut").hidden = true;
      document.querySelector("#accountSignedIn").hidden = false;
      document.querySelector("#ownerTools").hidden = true;
      document.querySelector("#signedInEmail").textContent = authSession.user?.email || "Signed in";
      document.querySelector("#signedInProfile").textContent = "Could not load your profile.";
    }
  }
}

async function submitAccountForm(event) {
  event.preventDefault();
  const email = document.querySelector("#accountEmail").value.trim();
  const password = document.querySelector("#accountPassword").value;
  const username = document.querySelector("#accountUsername").value.trim();
  const submitButton = document.querySelector("#accountSubmit");
  submitButton.disabled = true;
  setAccountStatus(accountMode === "signup" ? "Creating your account…" : "Signing in…");
  try {
    if (accountMode === "signup") {
      const result = await supabaseRequest("/auth/v1/signup", {
        method: "POST",
        body: { email, password, data: { username } }
      });
      if (!result.access_token) {
        showAccountMode("signin");
        setAccountStatus("Account created. Check your email to confirm it, then sign in.");
        return;
      }
      const session = {
        ...result,
        expires_at: result.expires_at || Math.floor(Date.now() / 1000) + result.expires_in
      };
      saveAuthSession(session);
    } else {
      const result = await supabaseRequest("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: { email, password }
      });
      const session = {
        ...result,
        expires_at: result.expires_at || Math.floor(Date.now() / 1000) + result.expires_in
      };
      saveAuthSession(session);
    }
    await openAccount();
  } catch (error) {
    setAccountStatus(error.message, true);
  } finally {
    submitButton.disabled = false;
  }
}

async function submitOwnerCommand(event) {
  event.preventDefault();
  const commandInput = document.querySelector("#ownerCommandInput");
  const command = commandInput.value.trim();
  if (!command) return;
  try {
    const session = await getValidSession();
    if (!session) throw new Error("Sign in again to run owner commands.");
    setAccountStatus("Running command…");
    const result = await supabaseRequest("/functions/v1/owner-command", {
      method: "POST",
      accessToken: session.access_token,
      body: { action: "command", command }
    });
    commandInput.value = "";
    await loadCloudProfile(session);
    document.querySelector("#signedInProfile").textContent = `@${cloudProfile.username} · ${Number(cloudProfile.coins).toLocaleString()} coins · ${cloudProfile.crate_credits} crate credits`;
    setAccountStatus(result.message || "Command completed.");
  } catch (error) {
    setAccountStatus(error.message, true);
  }
}

async function signOut() {
  try {
    const session = await getValidSession();
    if (session) {
      await supabaseRequest("/auth/v1/logout", { method: "POST", accessToken: session.access_token });
    }
  } catch (error) {
    console.warn("Remote sign out failed; clearing this browser session.", error);
  } finally {
    saveAuthSession(null);
    cloudProfile = null;
    isOwner = false;
    ownerFreeBoxes = false;
    ownerStatusReady = false;
    setAccountStatus("Signed out.");
    renderShop();
    setTimeout(() => {
      document.querySelector("#accountSignedOut").hidden = false;
      document.querySelector("#accountSignedIn").hidden = true;
      showAccountMode("signin");
    }, 350);
  }
}

function showView(view) {
  clearInterval(timerId);
  document.querySelectorAll(".view").forEach(el => el.classList.remove("active"));
  view.classList.add("active");
  document.body.classList.toggle("playing", view === gameView || view === resultsView);
  if ([lobbyView, shopView, lockerView].includes(view)) {
    activePage = view.id;
    document.querySelectorAll(".nav-button").forEach(button => button.classList.toggle("active", button.dataset.page === activePage));
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToPage(id) {
  const page = document.getElementById(id);
  if (page) showView(page);
}

function renderGames(category = "Popular") {
  const filtered = category === "Popular" ? games : games.filter(game => game.category === category);
  gameGrid.innerHTML = filtered.map(game => `
    <button class="game-card" data-title="${game.title}">
      <div class="card-art ${game.art}">
        <span class="card-badge">${game.level.toUpperCase()}</span>
        <div class="mascot">${game.mascot}</div>
      </div>
      <div class="card-info"><h3>${game.title}</h3><p><strong>${game.players}</strong> players this week</p></div>
    </button>
  `).join("");
  gameGrid.querySelectorAll(".game-card").forEach(card => {
    card.addEventListener("click", () => {
      activeGame = games.find(game => game.title === card.dataset.title) || games[0];
      startGame();
    });
  });
}

function renderAccount() {
  document.querySelector("#coinsTop").textContent = state.coins.toLocaleString();
  document.querySelector("#shopCoins").textContent = state.coins.toLocaleString();
  document.querySelector("#coinsGame").textContent = state.coins.toLocaleString();
  document.querySelector("#hubName").textContent = state.name || "Quiz Champ";
  const skin = getEquipped("skin");
  const tag = getEquipped("tag");
  document.querySelector("#hubAvatar").innerHTML = renderSkinCharacter(skin, "small");
  document.querySelector("#headerAvatar").innerHTML = renderSkinCharacter(skin, "tiny");
  document.querySelector("#hubTag").textContent = tag.name;
}

function renderSkinCharacter(item, size = "") {
  const creature = item.creature || "round";
  return `<span class="toy-skin toy-${creature} ${size}" role="img" aria-label="${item.name}" style="--skin-color:${item.color}">
    <span class="toy-face"><i></i><i></i></span><i class="toy-smile"></i><span class="toy-badge">${item.emoji}</span>
  </span>`;
}

function renderCosmetic(item, size = "") {
  return item.type === "skin" ? renderSkinCharacter(item, size) : item.emoji;
}

function getEquipped(type) {
  return cosmetics.find(item => item.id === state.equipped[type]) || cosmetics.find(item => item.type === type);
}

function renderShop() {
  const featuredIds = ["skin-mossbit", "skin-comet-cat", "skin-reef-buddy", "skin-cloud-lamb", "clothes-leaf-cape", "clothes-comet-scarf", "tag-garden-guide", "nameplate-seaglass"];
  const featured = featuredIds.map(id => cosmetics.find(item => item.id === id)).filter(Boolean);
  document.querySelector("#shopGrid").innerHTML = featured.map(item => {
    const owned = state.owned.includes(item.id);
    return `<article class="shop-item ${rarityClass[item.rarity]}">
      <div class="cosmetic-art ${item.type === "skin" ? "skin-art" : ""}" style="--item-color:${item.color}">${renderCosmetic(item)}<small>${item.rarity}</small></div>
      <div class="shop-item-copy"><small>${typeSingular[item.type].toUpperCase()}</small><strong>${item.name}</strong><span>${item.rarity}</span></div>
      <button class="buy-button" data-buy="${item.id}" ${owned || state.coins < item.price ? "disabled" : ""}>${owned ? "Owned" : `★ ${item.price}`}</button>
    </article>`;
  }).join("");
  document.querySelectorAll("[data-buy]").forEach(button => button.addEventListener("click", () => buyItem(button.dataset.buy)));
  renderLootBoxes();
}

function renderLootBoxes() {
  const grid = document.querySelector("#lootBoxGrid");
  const crateCredits = Number(cloudProfile?.crate_credits || 0);
  const freeCrates = isOwner && ownerFreeBoxes;
  const creditNote = document.querySelector("#crateCreditNote");
  creditNote.hidden = crateCredits === 0;
  creditNote.textContent = crateCredits ? `🎁 You have ${crateCredits} free crate ${crateCredits === 1 ? "credit" : "credits"} ready to use.` : "";
  grid.innerHTML = lootBoxes.map(box => {
    const previews = box.itemIds
      .map(id => cosmetics.find(item => item.id === id))
      .filter(item => item?.type === "skin")
      .slice(0, 3);
    const availableCount = box.itemIds.filter(id => !state.owned.includes(id)).length;
    return `<article class="loot-box-card ${box.art}">
      <div class="crate-art" aria-hidden="true">
        <span class="crate-sparkle">✦</span><span class="crate-emblem">${box.icon}</span>
        <div class="crate-box"><i></i><b></b><small>KK</small></div>
        <div class="crate-preview-row">${previews.map(item => renderSkinCharacter(item, "tiny")).join("")}</div>
      </div>
      <div class="crate-copy">
        <span class="crate-theme">${box.theme}</span>
        <h3>${box.name}</h3>
        <p>${box.description}</p>
        <div class="crate-reward-count">${availableCount} ${availableCount === 1 ? "new item" : "items"} to collect</div>
        <button class="crate-open-button" data-open-crate="${box.id}" ${!freeCrates && crateCredits === 0 && state.coins < box.cost ? "disabled" : ""}>
          <span>Open crate</span><strong>${freeCrates ? "FREE · OWNER" : crateCredits ? "🎁 FREE CREDIT" : `<i>★</i> ${box.cost}`}</strong>
        </button>
      </div>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-open-crate]").forEach(button => {
    button.addEventListener("click", () => openLootBox(button.dataset.openCrate));
  });
}

function renderLocker() {
  const available = cosmetics.filter(item => item.type === lockerType && state.owned.includes(item.id));
  document.querySelector("#collectionCount").textContent = state.owned.length;
  document.querySelector("#lockerItemGrid").innerHTML = available.map(item => {
    const equipped = state.equipped[lockerType] === item.id;
    return `<button class="locker-item ${equipped ? "equipped" : ""}" data-equip="${item.id}" aria-pressed="${equipped}">
      <span class="locker-item-art ${item.type === "skin" ? "skin-locker-art" : ""}" style="--item-color:${item.color}">${renderCosmetic(item, "tiny")}</span>
      <span><strong>${item.name}</strong><small>${equipped ? "Equipped" : item.rarity}</small></span>
      ${equipped ? '<i>✓</i>' : ""}
    </button>`;
  }).join("");
  document.querySelectorAll("[data-equip]").forEach(button => button.addEventListener("click", () => equipItem(button.dataset.equip)));
  renderPlayerPreview();
}

function renderPlayerPreview() {
  const skin = getEquipped("skin");
  const clothes = getEquipped("clothes");
  const tag = getEquipped("tag");
  const nameplate = getEquipped("nameplate");
  const preview = document.querySelector("#playerPreview");
  preview.innerHTML = `<div class="preview-halo"></div><div class="preview-mascot">${renderSkinCharacter(skin, "large")}<i>${clothes.emoji}</i></div>
    <div class="preview-nameplate" style="--plate-color:${nameplate.color}"><strong></strong><small>${tag.emoji} ${tag.name}</small></div>`;
  preview.querySelector(".preview-nameplate strong").textContent = state.name || "Quiz Champ";
}

async function spendCloudCoins(amount) {
  const session = await getValidSession();
  if (!session) throw new Error("Sign in again before spending account coins.");
  const remaining = await supabaseRequest("/rest/v1/rpc/kingkit_spend_coins", {
    method: "POST",
    accessToken: session.access_token,
    body: { coin_amount: amount }
  });
  cloudProfile.coins = Number(remaining);
  state.coins = cloudProfile.coins;
  return state.coins;
}

async function buyItem(id) {
  const item = cosmetics.find(candidate => candidate.id === id);
  if (!item || state.owned.includes(id)) return;
  try {
    if (authSession) {
      await spendCloudCoins(item.price);
    } else {
      if (state.coins < item.price) {
        showToast("Not quite enough coins for that one.");
        return;
      }
      state.coins -= item.price;
    }
    state.owned.push(item.id);
    saveState();
    renderAccount();
    renderShop();
    renderLocker();
    showToast(`${item.name} added to your locker!`);
  } catch (error) {
    showToast(error.message);
  }
}

function equipItem(id) {
  const item = cosmetics.find(candidate => candidate.id === id);
  if (!item || !state.owned.includes(id)) return;
  state.equipped[item.type] = item.id;
  saveState();
  renderAccount();
  renderLocker();
}

async function openLootBox(crateId) {
  const box = lootBoxes.find(candidate => candidate.id === crateId);
  if (!box) return;
  const hasCredit = Number(cloudProfile?.crate_credits || 0) > 0;
  const freeForOwner = isOwner && ownerFreeBoxes;
  if (!hasCredit && !freeForOwner && state.coins < box.cost) {
    showToast(`You need ${box.cost.toLocaleString()} coins to open this crate.`);
    return;
  }
  try {
    if (hasCredit) {
      const session = await getValidSession();
      if (!session) throw new Error("Sign in again to use your crate credit.");
      const remaining = await supabaseRequest("/rest/v1/rpc/kingkit_redeem_crate_credit", {
        method: "POST",
        accessToken: session.access_token,
        body: {}
      });
      cloudProfile.crate_credits = Number(remaining);
    } else if (!freeForOwner) {
      if (authSession) await spendCloudCoins(box.cost);
      else state.coins -= box.cost;
    }
  } catch (error) {
    showToast(error.message);
    return;
  }
  const unowned = box.itemIds
    .map(id => cosmetics.find(item => item.id === id))
    .filter(item => item && !state.owned.includes(item.id));
  if (unowned.length === 0) {
    if (cloudProfile) {
      try {
        state.coins = await awardCloudCoins(100);
      } catch (error) {
        console.error("Could not save the crate completion bonus.", error);
        showToast("The crate bonus could not be saved to your account.");
      }
    } else {
      state.coins += 100;
    }
    saveState();
    renderAccount();
    renderShop();
    showReward(null, "You have every item in this collection! Here are 100 coins back.");
    return;
  }
  const item = drawReward(unowned, box.premium);
  state.owned.push(item.id);
  saveState();
  renderAccount();
  renderShop();
  renderLocker();
  showReward(item, `${item.rarity} ${typeSingular[item.type].toLowerCase()} from ${box.name} unlocked and added to your locker.`);
}

async function awardCloudCoins(amount) {
  const session = await getValidSession();
  if (!session) throw new Error("Sign in again to collect account coins.");
  const balance = await supabaseRequest("/rest/v1/rpc/kingkit_award_game_coins", {
    method: "POST",
    accessToken: session.access_token,
    body: { coin_amount: amount }
  });
  cloudProfile.coins = Number(balance);
  return cloudProfile.coins;
}

function drawReward(items, premium) {
  const weights = premium
    ? { Common: 25, Rare: 50, Epic: 25 }
    : { Common: 65, Rare: 28, Epic: 7 };
  const weighted = items.flatMap(item => Array(weights[item.rarity]).fill(item));
  return weighted[Math.floor(Math.random() * weighted.length)];
}

function showReward(item, message) {
  document.querySelector("#rewardTitle").textContent = item ? "A new find!" : "Bonus coins!";
  document.querySelector("#rewardMessage").textContent = message;
  const rewardItem = document.querySelector("#rewardItem");
  rewardItem.innerHTML = item
    ? `<div class="reward-item ${rarityClass[item.rarity]}"><span class="reward-visual" style="--item-color:${item.color}">${renderCosmetic(item, item.type === "skin" ? "large" : "")}</span><strong>${item.name}</strong><small>${item.rarity} · ${typeLabels[item.type]}</small></div>`
    : `<div class="reward-item bonus-reward"><span>★</span><strong>100 coins</strong></div>`;
  document.querySelector("#rewardModal").hidden = false;
  document.querySelector("#closeReward").focus();
}

function closeReward() {
  document.querySelector("#rewardModal").hidden = true;
}

function startGame() {
  clearInterval(timerId);
  currentIndex = 0;
  answeredCount = 0;
  correctAnswers = 0;
  earnedCoins = 0;
  survivalMisses = 0;
  const questionCount = modes[selectedMode].questionCount;
  currentQuestions = [...questionBank].sort(() => Math.random() - 0.5).slice(0, questionCount);
  showView(gameView);
  renderQuestion();
}

function renderQuestion() {
  clearInterval(timerId);
  timeLeft = modes[selectedMode].seconds;
  const question = currentQuestions[currentIndex];
  if (!question) return showResults();
  const total = currentQuestions.length;
  document.querySelector("#roundLabel").textContent = selectedMode === "survival"
    ? `Question ${currentIndex + 1} · ${3 - survivalMisses} lives`
    : `Question ${currentIndex + 1} of ${total}`;
  document.querySelector("#progressFill").style.width = `${((currentIndex + 1) / total) * 100}%`;
  document.querySelector("#questionText").textContent = question.q;
  document.querySelector("#difficultyLabel").textContent = question.difficulty.toUpperCase();
  document.querySelector("#timerRing").textContent = timeLeft;
  document.querySelector("#timerRing").style.setProperty("--timer", "100%");
  document.querySelector("#gameContext").textContent = `${modes[selectedMode].name}  ·  ${activeGame.title}  ·  ${botCount} ${botCount === 1 ? "bot" : "bots"}`;
  document.querySelector("#answers").innerHTML = question.a.map((answer, index) =>
    `<button class="answer-button" data-index="${index}">${answer}</button>`
  ).join("");
  document.querySelectorAll(".answer-button").forEach(button => {
    button.addEventListener("click", () => answerQuestion(Number(button.dataset.index)));
  });
  timerId = setInterval(() => {
    timeLeft -= 1;
    document.querySelector("#timerRing").textContent = timeLeft;
    document.querySelector("#timerRing").style.setProperty("--timer", `${(timeLeft / modes[selectedMode].seconds) * 100}%`);
    if (timeLeft <= 0) {
      clearInterval(timerId);
      answerQuestion(-1);
    }
  }, 1000);
}

async function answerQuestion(selected) {
  clearInterval(timerId);
  const question = currentQuestions[currentIndex];
  if (!question) return;
  answeredCount += 1;
  const buttons = [...document.querySelectorAll(".answer-button")];
  buttons.forEach(button => button.disabled = true);
  if (selected === question.correct) {
    correctAnswers += 1;
    const reward = 20 + timeLeft;
    buttons[selected].classList.add("correct");
    chime(true);
    if (authSession && cloudProfile) {
      try {
        state.coins = await awardCloudCoins(reward);
        earnedCoins += reward;
      } catch (error) {
        showToast(error.message);
      }
    } else {
      earnedCoins += reward;
      state.coins += reward;
    }
  } else {
    if (selected >= 0) buttons[selected].classList.add("wrong");
    buttons[question.correct].classList.add("correct");
    if (selected !== -1) chime(false);
    if (selectedMode === "survival") survivalMisses += 1;
  }
  saveState();
  renderAccount();
  document.querySelector("#coinsGame").textContent = state.coins.toLocaleString();
  setTimeout(() => {
    currentIndex += 1;
    if (selectedMode === "survival" && survivalMisses >= 3) return showResults();
    if (currentIndex < currentQuestions.length) renderQuestion();
    else showResults();
  }, 750);
}

function showResults() {
  clearInterval(timerId);
  const accuracy = answeredCount ? Math.round((correctAnswers / answeredCount) * 100) : 0;
  document.querySelector("#correctCount").textContent = `${correctAnswers}/${answeredCount}`;
  document.querySelector("#accuracyCount").textContent = `${accuracy}%`;
  document.querySelector("#earnedCount").textContent = `+${earnedCoins}`;
  document.querySelector("#resultTitle").textContent = accuracy >= 80 ? "Amazing!" : accuracy >= 50 ? "Nice work!" : "Good effort!";
  document.querySelector("#resultSubtitle").textContent = `${activeGame.title} · ${modes[selectedMode].name}`;
  renderBotResults();
  showView(resultsView);
  makeConfetti();
}

function renderBotResults() {
  const botNames = ["Pixel", "Noodle", "Comet", "Bubbles", "Byte"];
  const bots = botNames.slice(0, botCount).map(name => ({
    name,
    score: Math.floor(Math.random() * (currentQuestions.length + 1))
  }));
  bots.push({ name: state.name || "You", score: correctAnswers, player: true });
  bots.sort((a, b) => b.score - a.score);
  document.querySelector("#botResults").innerHTML = `<p class="eyebrow">PRACTICE ROOM</p>${bots.map((player, index) =>
    `<div class="bot-result ${player.player ? "you-result" : ""}"><span>${index === 0 ? "🏆" : player.player ? "😎" : "🤖"} ${player.name}</span><strong>${player.score} correct</strong></div>`
  ).join("")}`;
}

function updateBotCount(amount) {
  botCount = Math.max(0, Math.min(5, botCount + amount));
  document.querySelector("#botCount").textContent = botCount;
  document.querySelector("#botsMinus").disabled = botCount === 0;
  document.querySelector("#botsPlus").disabled = botCount === 5;
}

function makeConfetti() {
  const confetti = document.querySelector("#confetti");
  confetti.innerHTML = "";
  const colors = ["#7559ef", "#ffc83d", "#31c7a2", "#ef6a78", "#5e95ef"];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("i");
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * -2.8}s`;
    piece.style.animationDuration = `${2.2 + Math.random() * 1.8}s`;
    confetti.appendChild(piece);
  }
}

function chime(correct) {
  if (!soundEnabled) return;
  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = correct ? 660 : 220;
    gain.gain.setValueAtTime(.05, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .18);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + .18);
  } catch (error) {
    console.warn("Sound playback is unavailable.", error);
  }
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    renderGames(tab.dataset.category);
  });
});

document.querySelectorAll(".mode-card").forEach(card => {
  card.addEventListener("click", () => {
    selectedMode = card.dataset.mode;
    document.querySelectorAll(".mode-card").forEach(modeCard => modeCard.classList.toggle("selected", modeCard === card));
  });
});

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => goToPage(button.dataset.page));
});
document.querySelector("#brandButton").addEventListener("click", () => goToPage("lobbyView"));
document.querySelector("#headerAvatar").addEventListener("click", () => goToPage("lockerView"));
document.querySelector("#accountButton").addEventListener("click", openAccount);
document.querySelector("#closeAccount").addEventListener("click", () => {
  document.querySelector("#accountModal").hidden = true;
});
document.querySelector("#accountModal").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.hidden = true;
});
document.querySelector("#accountForm").addEventListener("submit", submitAccountForm);
document.querySelector("#accountSwitch").addEventListener("click", () => {
  showAccountMode(accountMode === "signin" ? "signup" : "signin");
});
document.querySelector("#ownerCommandForm").addEventListener("submit", submitOwnerCommand);
document.querySelector("#signOutButton").addEventListener("click", signOut);
document.querySelector("#quickPlayButton").addEventListener("click", startGame);
document.querySelector("#playAgainButton").addEventListener("click", startGame);
document.querySelector("#lobbyButton").addEventListener("click", () => goToPage("lobbyView"));
document.querySelector("#backButton").addEventListener("click", () => goToPage("lobbyView"));
document.querySelector("#botsMinus").addEventListener("click", () => updateBotCount(-1));
document.querySelector("#botsPlus").addEventListener("click", () => updateBotCount(1));
document.querySelector("#closeReward").addEventListener("click", closeReward);
document.querySelector("#rewardDone").addEventListener("click", closeReward);
document.querySelector("#rewardModal").addEventListener("click", event => {
  if (event.target === event.currentTarget) closeReward();
});
document.querySelector("#playerNameInput").addEventListener("input", event => {
  state.name = event.currentTarget.value.trim().slice(0, 18);
  saveState();
  renderAccount();
  renderPlayerPreview();
});
document.querySelectorAll(".locker-tab").forEach(button => {
  button.addEventListener("click", () => {
    lockerType = button.dataset.cosmeticType;
    document.querySelectorAll(".locker-tab").forEach(tab => tab.classList.toggle("active", tab === button));
    renderLocker();
  });
});
document.querySelector("#soundButton").addEventListener("click", event => {
  soundEnabled = !soundEnabled;
  event.currentTarget.textContent = soundEnabled ? "♪" : "×";
  event.currentTarget.setAttribute("aria-label", soundEnabled ? "Mute sound" : "Enable sound");
});

renderGames();
renderAccount();
renderShop();
renderLocker();
updateBotCount(0);
