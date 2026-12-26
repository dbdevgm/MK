const ENCRYPTED_LETTER_PAYLOAD = "DHcIk4Cl6vy/66szeqJJYg==.85kPjvZIGPkUbHde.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";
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

        const isCurrent = index === currentTrackIndex;
        const isActive = isPlaying && isCurrent;
        if (isActive) {
            btn.classList.add("active");
        } else if (isCurrent) {
            btn.classList.add("selected");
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
        const emojiRegex = /(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)/gu;

        (data.paragraphs || []).forEach((text) => {
            const p = document.createElement("p");
            const parts = String(text).split(emojiRegex);

            parts.forEach((part) => {
                if (!part) return;
                if (/\p{Extended_Pictographic}/u.test(part)) {
                    const span = document.createElement("span");
                    span.className = "emoji-normal";
                    span.textContent = part;
                    p.appendChild(span);
                } else {
                    p.appendChild(document.createTextNode(part));
                }
            });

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
