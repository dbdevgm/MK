const ENCRYPTED_LETTER_PAYLOAD = "pUzUAL52Dn+qH5h4xhFCYw==.mD/Foas1Wydq3/mH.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";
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
