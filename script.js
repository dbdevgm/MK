const ENCRYPTED_LETTER_PAYLOAD = "3Z6tINVRsat94NC4uPx5rQ==.sq7aU7bb2llQFi7p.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";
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
