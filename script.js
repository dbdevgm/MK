const ENCRYPTED_LETTER_PAYLOAD = "l3fuVDGkD/DqDHSDOvSYww==.kI+2ghEClelVdbfj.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";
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

    const raw = payloadStr.trim();
    if (raw.length < 52) {
        throw new Error("Invalid payload");
    }

    const normalizedPayload = raw.slice(0, 42) + raw.slice(52);
    const parts = normalizedPayload.split(".");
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
