const ENCRYPTED_LETTER_PAYLOAD = "DL9Jt9Wc1fe5WbHFEqi19A==.s2gMWdmhr2riZ2LK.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";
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
