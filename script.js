const ENCRYPTED_LETTER_PAYLOAD = "W7THDctN1viIXbu26cYUKQ==.9tgBPlf8hzGLWywb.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";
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
