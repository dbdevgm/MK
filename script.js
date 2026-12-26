const ENCRYPTED_LETTER_PAYLOAD = "peI5jbvwDSQa32829zcv3Q==.bEecNM3tpR9HuuyH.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";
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
