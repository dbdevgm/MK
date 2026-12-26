const ENCRYPTED_LETTER_PAYLOAD = "Mabif+4/Tt7ZdHd2K/+mPA==.QKDEXertHAtAJ11b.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";
const MAX_TRACKS = 8;

const AUDIO_TRACKS = [
    "audio/1. 慢食夏昼.m4a",
    "audio/2. 夏に花が散る.m4a",
    "audio/3. My Soul.m4a",
    "audio/4. Flower Dance.m4a",
    "audio/5. Hope.m4a",
    "audio/6. So Beautiful.m4a",
    "audio/7. 花.m4a",
    "audio/8. 青空.m4a",
];

const envelope = document.getElementById("envelope");
const sealContainer = document.getElementById("sealContainer");
const waxSealBtn = document.getElementById("waxSealBtn");
const passwordPopover = document.getElementById("passwordPopover");
const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const errorMsg = document.getElementById("errorMsg");
const hintCaption = document.getElementById("hintCaption");
const letterModal = document.getElementById("letterModal");
const letterPaper = document.querySelector(".letter-paper");
const openMainLetterBtn = document.getElementById("openMainLetterBtn");
const closeLetterBtn = document.getElementById("closeLetterBtn");

const introCardTextEl = document.getElementById("introCardText");
const letterTitleEl = document.getElementById("letterTitle");
const letterBodyEl = document.getElementById("letterBody");
const letterSignatureEl = document.getElementById("letterSignature");
const psNoteBodyEl = document.getElementById("psNoteBody");

const psAnchor = document.getElementById("psAnchor");
const psTabBtn = document.getElementById("psTabBtn");
const psNoteCard = document.getElementById("psNoteCard");
const psCloseBtn = document.getElementById("psCloseBtn");

const bgMusic = document.getElementById("bgMusic");
const musicWidget = document.getElementById("musicWidget");
const musicBtn = document.getElementById("musicBtn");
const musicBtnText = document.getElementById("musicBtnText");
const musicPlaylistPopover = document.getElementById("musicPlaylistPopover");
const musicPlaylistEl = document.getElementById("musicPlaylist");

bgMusic.loop = false;

let isPopoverOpen = false;
let isPlaying = false;
let isPlaylistOpen = false;
let isPsUnlocked = false;
let isFoldingLetter = false;
let isUnlocking = false;
let currentTrackIndex = 0;
let savedTrackIndex = 0;
let savedTrackTime = 0;
let hasSavedResumePoint = false;
let fadeInterval = null;
let hoverCloseTimer = null;
let closeTimers = [];

function setLetterModalState(open) {
    if (!letterModal) return;

    if (!open && letterModal.contains(document.activeElement)) {
        document.activeElement.blur();
    }

    letterModal.inert = !open;
    letterModal.setAttribute("aria-hidden", String(!open));
}

setLetterModalState(false);

function normalizeTracks(tracks) {
    return tracks
        .filter((src) => typeof src === "string" && src.trim().length > 0)
        .slice(0, MAX_TRACKS)
        .map((rawSrc) => {
            const trimmed = rawSrc.trim();
            const src = trimmed.startsWith("audio/") ? trimmed : `audio/${trimmed}`;
            const fileName = decodeURIComponent(src.split("/").pop() || "");
            const title = fileName.replace(/\.(m4a|mp3)$/i, "");
            return { src, title };
        });
}

let playlist = normalizeTracks(AUDIO_TRACKS);

function clearCloseTimers() {
    closeTimers.forEach((id) => clearTimeout(id));
    closeTimers = [];
}

function clearHoverCloseTimer() {
    if (hoverCloseTimer) {
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = null;
    }
}

function setPsOpen(open) {
    if (!psTabBtn || !psNoteCard) return;
    psNoteCard.classList.toggle("open", open);
    psNoteCard.setAttribute("aria-hidden", String(!open));
    psTabBtn.classList.toggle("active", open);
    psTabBtn.setAttribute("aria-expanded", String(open));
}

function setPsUnlocked(unlocked) {
    isPsUnlocked = unlocked;
    if (psAnchor) {
        psAnchor.classList.toggle("unlocked", unlocked);
    }
    if (!unlocked) {
        setPsOpen(false);
    }
}

function updatePsScrollThreshold() {
    if (!letterPaper || !psAnchor) return;
    const maxScroll = letterPaper.scrollHeight - letterPaper.clientHeight;

    if (maxScroll <= 0) {
        setPsUnlocked(true);
        return;
    }

    const ratio = letterPaper.scrollTop / maxScroll;
    setPsUnlocked(ratio >= 0.8);
}

function resetLetterScroll() {
    if (letterPaper) {
        letterPaper.scrollTop = 0;
    }
    setPsUnlocked(false);
}

if (letterPaper) {
    letterPaper.addEventListener("scroll", updatePsScrollThreshold, { passive: true });
}

if (openMainLetterBtn) {
    openMainLetterBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        resetLetterScroll();
        letterModal.classList.remove("show-intro");
        playBackgroundMusic();
        requestAnimationFrame(() => {
            resetLetterScroll();
            updatePsScrollThreshold();
        });
    });
}

if (psTabBtn && psNoteCard) {
    psTabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!isPsUnlocked) return;
        const isOpen = psNoteCard.classList.contains("open");
        setPsOpen(!isOpen);
    });
}

if (psCloseBtn) {
    psCloseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setPsOpen(false);
    });
}

function setPlaylistOpen(open) {
    isPlaylistOpen = open;
    musicPlaylistPopover.classList.toggle("open", open);
    musicBtn.setAttribute("aria-expanded", String(open));
}

function renderPlaylist() {
    musicPlaylistEl.innerHTML = "";

    if (playlist.length === 0) {
        const li = document.createElement("li");
        li.className = "music-playlist-empty";
        li.textContent = "Chưa có bài nhạc trong audio/";
        musicPlaylistEl.appendChild(li);
        return;
    }

    playlist.forEach((track, index) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "music-track-btn";
        btn.setAttribute("role", "menuitem");

        const isActive = isPlaying && index === currentTrackIndex;
        if (isActive) {
            btn.classList.add("active");
        }

        const titleSpan = document.createElement("span");
        titleSpan.className = "music-track-title";
        titleSpan.textContent = track.title;

        const statusSpan = document.createElement("span");
        statusSpan.className = "music-track-status";
        statusSpan.textContent = "";

        btn.append(titleSpan, statusSpan);
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            clearHoverCloseTimer();
            hasSavedResumePoint = false;
            savedTrackTime = 0;
            playTrackAt(index, 0);
            setPlaylistOpen(false);
        });

        li.appendChild(btn);
        musicPlaylistEl.appendChild(li);
    });
}

function updateMusicUI(playing) {
    isPlaying = playing;
    if (playing) {
        musicBtn.classList.add("playing");
        musicBtnText.textContent = "Đang phát";
    } else {
        musicBtn.classList.remove("playing");
        musicBtnText.textContent = "Bật nhạc";
    }
    renderPlaylist();
}

function applyTrackSource(index) {
    if (playlist.length === 0) return false;
    currentTrackIndex = Math.max(0, Math.min(index, playlist.length - 1));
    const targetSrc = playlist[currentTrackIndex].src;
    const currentAttrSrc = bgMusic.getAttribute("src");
    if (currentAttrSrc !== targetSrc) {
        bgMusic.setAttribute("src", targetSrc);
        bgMusic.load();
        return true;
    }
    return false;
}

function seekWhenReady(targetTime) {
    const safeTime = Math.max(0, targetTime || 0);
    if (safeTime === 0) {
        bgMusic.currentTime = 0;
        return;
    }

    const applySeek = () => {
        const duration = Number.isFinite(bgMusic.duration) ? bgMusic.duration : safeTime;
        bgMusic.currentTime = Math.min(safeTime, Math.max(0, duration - 0.5));
    };

    if (bgMusic.readyState >= 1) {
        applySeek();
    } else {
        bgMusic.addEventListener("loadedmetadata", applySeek, { once: true });
    }
}

function playTrackAt(index, startTime = 0) {
    if (playlist.length === 0) return;
    if (fadeInterval) {
        clearInterval(fadeInterval);
        fadeInterval = null;
    }

    const switchingTrack = index !== currentTrackIndex;
    const sourceChanged = applyTrackSource(index);

    if (switchingTrack || sourceChanged) {
        seekWhenReady(startTime);
    } else if (typeof startTime === "number") {
        seekWhenReady(startTime);
    }

    bgMusic.volume = 0.65;

    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
        playPromise
            .then(() => updateMusicUI(true))
            .catch(() => {
                updateMusicUI(false);
            });
    }
}

function playBackgroundMusic() {
    if (hasSavedResumePoint) {
        const resumeIndex = savedTrackIndex;
        const resumeTime = savedTrackTime;
        hasSavedResumePoint = false;
        playTrackAt(resumeIndex, resumeTime);
        return;
    }
    playTrackAt(currentTrackIndex, bgMusic.currentTime || 0);
}

function stopBackgroundMusic() {
    if (fadeInterval) {
        clearInterval(fadeInterval);
        fadeInterval = null;
    }

    savedTrackIndex = currentTrackIndex;
    savedTrackTime = Number.isFinite(bgMusic.currentTime) ? bgMusic.currentTime : 0;
    hasSavedResumePoint = true;

    if (bgMusic.paused) {
        updateMusicUI(false);
        return;
    }

    fadeInterval = setInterval(() => {
        if (bgMusic.volume > 0.08) {
            bgMusic.volume = Math.max(0, bgMusic.volume - 0.08);
        } else {
            clearInterval(fadeInterval);
            fadeInterval = null;
            bgMusic.pause();
            bgMusic.volume = 0.65;
            updateMusicUI(false);
        }
    }, 50);
}

musicBtn.addEventListener("pointerenter", () => {
    clearHoverCloseTimer();
    setPlaylistOpen(true);
});

musicBtn.addEventListener("pointerleave", (e) => {
    const nextTarget = e.relatedTarget;
    if (nextTarget && musicPlaylistPopover.contains(nextTarget)) return;
    hoverCloseTimer = setTimeout(() => {
        setPlaylistOpen(false);
    }, 120);
});

musicPlaylistPopover.addEventListener("pointerenter", () => {
    clearHoverCloseTimer();
});

musicPlaylistPopover.addEventListener("pointerleave", (e) => {
    const nextTarget = e.relatedTarget;
    if (nextTarget && musicBtn.contains(nextTarget)) return;
    hoverCloseTimer = setTimeout(() => {
        setPlaylistOpen(false);
    }, 120);
});

document.addEventListener("click", (e) => {
    if (!musicWidget.contains(e.target)) {
        clearHoverCloseTimer();
        setPlaylistOpen(false);
    }
    if (
        psNoteCard &&
        psNoteCard.classList.contains("open") &&
        !psNoteCard.contains(e.target) &&
        !(psTabBtn && psTabBtn.contains(e.target))
    ) {
        setPsOpen(false);
    }
});

musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clearHoverCloseTimer();

    if (isPlaying) {
        if (fadeInterval) clearInterval(fadeInterval);
        savedTrackIndex = currentTrackIndex;
        savedTrackTime = Number.isFinite(bgMusic.currentTime) ? bgMusic.currentTime : 0;
        hasSavedResumePoint = true;
        bgMusic.pause();
        updateMusicUI(false);
        setPlaylistOpen(true);
        return;
    }

    if (!isPlaylistOpen) {
        setPlaylistOpen(true);
    } else {
        playBackgroundMusic();
        setPlaylistOpen(false);
    }
});

bgMusic.addEventListener("ended", () => {
    if (playlist.length > 0) {
        const nextIndex = (currentTrackIndex + 1) % playlist.length;
        hasSavedResumePoint = false;
        savedTrackTime = 0;
        playTrackAt(nextIndex, 0);
    }
});

function openPasswordPopover() {
    isPopoverOpen = true;
    passwordPopover.classList.remove("collapsed");
    passwordPopover.classList.add("expanded");
    hintCaption.style.opacity = "0";
    passwordInput.focus({ preventScroll: true });
}

function closePasswordPopover() {
    isPopoverOpen = false;
    passwordPopover.classList.remove("expanded");
    passwordPopover.classList.add("collapsed");
    hintCaption.style.opacity = "1";
    errorMsg.textContent = "";
    errorMsg.classList.remove("show");
}

if (passwordPopover) {
    ["click", "touchstart", "pointerdown"].forEach((evt) => {
        passwordPopover.addEventListener(evt, (e) => {
            e.stopPropagation();
        }, { passive: true });
    });
}

waxSealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isPopoverOpen) {
        closePasswordPopover();
    } else {
        openPasswordPopover();
    }
});

function base64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
}

async function decryptLetterPayload(payloadStr, password) {
    if (!window.isSecureContext || !window.crypto || !window.crypto.subtle) {
        throw new Error("Web Crypto unavailable");
    }

    const parts = payloadStr.trim().split(".");
    if (parts.length !== 3) {
        throw new Error("Invalid payload");
    }

    const salt = base64ToBytes(parts[0]);
    const iv = base64ToBytes(parts[1]);
    const cipherBytes = base64ToBytes(parts[2]);

    const keyMaterial = await window.crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(password),
        "PBKDF2",
        false,
        ["deriveKey"]
    );

    const key = await window.crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt,
            iterations: 250000,
            hash: "SHA-256",
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"]
    );

    const plainBuf = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        key,
        cipherBytes
    );

    return JSON.parse(new TextDecoder().decode(plainBuf));
}

function renderDecryptedLetter(data) {
    if (introCardTextEl) introCardTextEl.textContent = data.intro || "";
    if (letterTitleEl) letterTitleEl.textContent = data.title || "";
    if (letterSignatureEl) letterSignatureEl.textContent = data.signature || "";
    if (psNoteBodyEl) psNoteBodyEl.textContent = data.ps || "";

    if (letterBodyEl) {
        letterBodyEl.innerHTML = "";
        (data.paragraphs || []).forEach((text) => {
            const p = document.createElement("p");
            p.textContent = text;
            letterBodyEl.appendChild(p);
        });
    }
}

function clearDecryptedLetter() {
    if (introCardTextEl) introCardTextEl.textContent = "";
    if (letterTitleEl) letterTitleEl.textContent = "";
    if (letterBodyEl) letterBodyEl.innerHTML = "";
    if (letterSignatureEl) letterSignatureEl.textContent = "";
    if (psNoteBodyEl) psNoteBodyEl.textContent = "";
}

function unlockEnvelope() {
    clearCloseTimers();
    isFoldingLetter = false;
    setPsOpen(false);
    letterModal.classList.remove("closing");

    errorMsg.textContent = "";
    errorMsg.classList.remove("show");

    isPopoverOpen = false;
    passwordPopover.classList.remove("expanded");
    passwordPopover.classList.add("collapsed");

    sealContainer.classList.add("hidden-seal");
    hintCaption.style.opacity = "0";

    setTimeout(() => {
        envelope.classList.add("is-open");
    }, 300);

    setTimeout(() => {
        envelope.classList.add("letter-slide-up");
    }, 1150);

    setTimeout(() => {
        resetLetterScroll();
        envelope.classList.add("opened-done");
        setLetterModalState(true);
        letterModal.classList.add("visible", "show-intro");
    }, 2150);
}

function showPasswordError(msg = "Thử lại nha người đẹp ☺️") {
    errorMsg.textContent = msg;
    errorMsg.classList.add("show");
    passwordPopover.classList.remove("shake");
    void passwordPopover.offsetWidth;
    passwordPopover.classList.add("shake");
    passwordInput.value = "";
}

async function checkPassword() {
    if (isUnlocking) return;
    const entered = passwordInput.value.trim();

    if (!entered) {
        showPasswordError();
        return;
    }

    if (!window.isSecureContext || !window.crypto?.subtle) {
        showPasswordError("Cần mở qua HTTPS hoặc localhost");
        return;
    }

    isUnlocking = true;
    unlockBtn.disabled = true;

    try {
        const decrypted = await decryptLetterPayload(ENCRYPTED_LETTER_PAYLOAD, entered);
        renderDecryptedLetter(decrypted);
        unlockEnvelope();
    } catch {
        showPasswordError();
    } finally {
        isUnlocking = false;
        unlockBtn.disabled = false;
    }
}

unlockBtn.addEventListener("click", checkPassword);
passwordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        checkPassword();
    }
});

function foldLetter() {
    if (isFoldingLetter) return;
    if (!letterModal.classList.contains("visible")) return;
    isFoldingLetter = true;

    clearCloseTimers();
    setPsOpen(false);

    letterModal.classList.add("closing");
    letterModal.classList.remove("visible", "show-intro");
    setLetterModalState(false);

    stopBackgroundMusic();

    closeTimers.push(setTimeout(() => {
        resetLetterScroll();
        clearDecryptedLetter();
        letterModal.classList.remove("closing");
        envelope.classList.remove("opened-done");
        envelope.classList.remove("letter-slide-up");
    }, 550));

    closeTimers.push(setTimeout(() => {
        envelope.classList.remove("is-open");
        passwordInput.value = "";
        isPopoverOpen = false;
        passwordPopover.classList.remove("expanded");
        passwordPopover.classList.add("collapsed");
        errorMsg.textContent = "";
        errorMsg.classList.remove("show");
    }, 1050));

    closeTimers.push(setTimeout(() => {
        sealContainer.classList.remove("hidden-seal");
        hintCaption.style.opacity = "1";
        isFoldingLetter = false;
    }, 1850));
}

closeLetterBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    foldLetter();
});

applyTrackSource(0);
renderPlaylist();
