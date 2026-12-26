const ENCRYPTED_LETTER_PAYLOAD = "DuVNVmjXBd9axX+L51/drw==.ZnNP433wfTTL5rWi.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";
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
