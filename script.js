// ================= NAVBAR DRAWER, THEME TOGGLE & SCROLL SLIM =================
(function initNavbarSystem() {
    const siteHeader = document.getElementById("siteHeader") || document.querySelector(".site-header");
    const navMenu = document.getElementById("navMenu");
    const navHamburgerBtn = document.getElementById("navHamburgerBtn");
    const navHamburgerIcon = document.getElementById("navHamburgerIcon");
    const navCloseBtn = document.getElementById("navCloseBtn");
    const navBackdrop = document.getElementById("navBackdrop");
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");

    function isDrawerOpen() {
        return Boolean(navMenu && navMenu.classList.contains("open"));
    }

    function openNavDrawer() {
        if (!navMenu) return;
        navMenu.classList.add("open");
        navMenu.setAttribute("aria-hidden", "false");
        if (navBackdrop) navBackdrop.classList.add("show");
        if (navHamburgerBtn) navHamburgerBtn.setAttribute("aria-expanded", "true");
        if (navHamburgerIcon) navHamburgerIcon.className = "fa-solid fa-xmark";
        
    }

    function closeNavDrawer() {
        if (!navMenu) return;
        navMenu.classList.remove("open");
        navMenu.setAttribute("aria-hidden", "true");
        if (navBackdrop) navBackdrop.classList.remove("show");
        if (navHamburgerBtn) navHamburgerBtn.setAttribute("aria-expanded", "false");
        if (navHamburgerIcon) navHamburgerIcon.className = "fa-solid fa-bars";
        
    }

    // Page load par drawer hamesha band rahe
    closeNavDrawer();

    if (navHamburgerBtn) {
        navHamburgerBtn.addEventListener("click", () => {
            if (isDrawerOpen()) {
                closeNavDrawer();
            } else {
                openNavDrawer();
            }
        });
    }

    if (navCloseBtn) navCloseBtn.addEventListener("click", closeNavDrawer);
    if (navBackdrop) navBackdrop.addEventListener("click", closeNavDrawer);

    document.querySelectorAll("#navMenu .nav-link").forEach((link) => {
        link.addEventListener("click", closeNavDrawer);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isDrawerOpen()) {
            closeNavDrawer();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 920 && isDrawerOpen()) {
            closeNavDrawer();
        }
    });

    function syncThemeLabel() {
        const isDark =
            document.body.classList.contains("dark-mode") ||
            document.documentElement.getAttribute("data-theme") === "dark";

        if (themeIcon) {
            themeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
        }
        if (themeLabel) {
            themeLabel.textContent = isDark ? "Light" : "Dark";
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const nowDark = document.body.classList.contains("dark-mode");
            document.documentElement.setAttribute("data-theme", nowDark ? "dark" : "light");
            localStorage.setItem("rootsTheme", nowDark ? "dark" : "light");
            syncThemeLabel();
        });
    }

    const savedTheme = localStorage.getItem("rootsTheme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        document.documentElement.setAttribute("data-theme", "dark");
    }
    syncThemeLabel();

    function handleNavbarScroll() {
        if (!siteHeader) return;
        const currentScroll = window.scrollY || window.pageYOffset || 0;
        if (currentScroll > 35) {
            siteHeader.classList.add("scrolled");
        } else {
            siteHeader.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleNavbarScroll, { passive: true });
    handleNavbarScroll();
})();

/* ================= PREMIUM GLASS PRELOADER LOGIC ================= */
(function initRootsPreloader() {
    const preloader = document.getElementById("rootsPreloader");
    const barFill = document.getElementById("preloaderBarFill");
    const percentText = document.getElementById("preloaderPercent");

    if (!preloader) return;

    document.body.style.overflow = "hidden";

    const minDisplayTime = 1350; // ~1.35s me smooth aur fast complete hoga
    const maxDisplayTime = 2400; // Kisi bhi halat me 2.4s se zyada nahi rukega
    const startTime = performance.now();
    let isWindowLoaded = document.readyState === "complete";
    let isHidden = false;

    window.addEventListener("load", () => {
        isWindowLoaded = true;
    });

    function closePreloader() {
        if (isHidden) return;
        isHidden = true;

        preloader.classList.add("is-hidden");
        preloader.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        setTimeout(() => {
            if (preloader.parentNode) {
                preloader.parentNode.removeChild(preloader);
            }
        }, 480);
    }

    function updateProgress(now) {
        const elapsed = now - startTime;
        let timeProgress = Math.min((elapsed / minDisplayTime) * 100, 100);

        if (!isWindowLoaded && elapsed < maxDisplayTime && timeProgress > 92) {
            timeProgress = 92;
        }

        const displayPercent = Math.floor(timeProgress);

        if (barFill) {
            barFill.style.width = `${displayPercent}%`;
        }
        if (percentText) {
            percentText.textContent = `${displayPercent}%`;
        }

        if (displayPercent >= 100 || elapsed >= maxDisplayTime) {
            if (barFill) barFill.style.width = "100%";
            if (percentText) percentText.textContent = "100%";
            setTimeout(closePreloader, 140);
        } else {
            requestAnimationFrame(updateProgress);
        }
    }

    requestAnimationFrame(updateProgress);
})();
// ================= HERO AUTOMATIC SLIDER + HOVER ARROW SWITCH =================
const heroSlides = document.querySelectorAll(".hero-slide");
const heroSlider = document.getElementById("heroSlider");
const heroPrevBtn = document.getElementById("heroPrevBtn");
const heroNextBtn = document.getElementById("heroNextBtn");

let currentHeroSlide = 0;
let heroAutoTimer = null;

function showHeroSlide(index) {
    if (heroSlides.length === 0) return;

    currentHeroSlide = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, idx) => {
        slide.classList.toggle("active", idx === currentHeroSlide);
    });
}

function startHeroAutoSlide() {
    stopHeroAutoSlide();
    if (heroSlides.length > 1) {
        heroAutoTimer = setInterval(() => {
            showHeroSlide(currentHeroSlide + 1);
        }, 3800);
    }
}

function stopHeroAutoSlide() {
    if (heroAutoTimer) {
        clearInterval(heroAutoTimer);
        heroAutoTimer = null;
    }
}

if (heroPrevBtn) {
    heroPrevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showHeroSlide(currentHeroSlide - 1);
        startHeroAutoSlide();
    });
}

if (heroNextBtn) {
    heroNextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showHeroSlide(currentHeroSlide + 1);
        startHeroAutoSlide();
    });
}

if (heroSlider) {
    heroSlider.addEventListener("mouseenter", stopHeroAutoSlide);
    heroSlider.addEventListener("mouseleave", startHeroAutoSlide);
}

showHeroSlide(0);
startHeroAutoSlide();

// ================= LATEST UPDATES, NEW BATCHES & SAVE JS =================
const STORAGE_KEY = "rootsClassesJoinRequests";
const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwpA4CgjPMl92xExSqPc_wChP7AEEDlG0ur5NeQd_d-LL97s_rk_o9AnAu7KIMkwtMCPA/exec";

const newBatches = [
    {
        title: "Class 8 Foundation Batch",
        type: "board",
        badge: "CBSE & BSEB",
        status: "New Batch",
        startDate: "10/December/2026",
        timing: "Subject-wise Batches",
        mode: "100% Syllabus complite"
    },
    {
        title: "Class 9 Foundation Batch",
        type: "board",
        badge: "CBSE & BSEB",
        status: "New Batch",
        startDate: "10/Dec/2026",
        timing: "Subject-wise Batches",
        mode: "100% Syllabus complite"
    },
    {
        title: "Class 10 Board Batch",
        type: "board",
        badge: "CBSE & BSEB",
        status: "Admissions Open",
        startDate: "10/Dec/2026",
        timing: "Subject-wise Batches",
        mode: "Concept + Board Practice"
    },
    {
        title: "Class 11 Foundation Batch",
        type: "Neet+Jee+board",
        badge: "CBSE & BSEB",
        status: "New Batch",
        startDate: "10/Dec/2026",
        timing: "Subject-wise Batches",
        mode: "Concept + Board Practice"
    },
    {
        title: "Class 12 Board Batch",
        type: "board",
        badge: "CBSE & BSEB",
        status: "New Batch",
        startDate: "10/Dec/2026",
        timing: "Subject-wise Batches",
        mode: "Concept + Board Practice"
    }
    // add more batch
];

const newBatchGrid = document.getElementById("newBatchGrid");
const batchSliderWrapper = document.getElementById("batchSliderWrapper");
const prevBatchBtn = document.getElementById("prevBatchBtn");
const nextBatchBtn = document.getElementById("nextBatchBtn");
const batchTabs = document.querySelectorAll(".batch-tab");

let activeBatchType = "all";
let batchSlideIndex = 0;
let selectedBatchTitle = "";

function getVisibleCardsCount() {
    return window.innerWidth <= 992 ? 1 : 3;
}

function getFilteredBatches() {
    return activeBatchType === "all"
        ? newBatches
        : newBatches.filter((b) => b.type === activeBatchType);
}

function updateBatchSliderPosition(totalCards) {
    if (!newBatchGrid || !batchSliderWrapper) return;

    const visibleCount = getVisibleCardsCount();
    const shouldSlide = totalCards > 3;

    batchSliderWrapper.classList.toggle("has-slider", shouldSlide);

    if (!shouldSlide) {
        batchSlideIndex = 0;
        newBatchGrid.style.transform = "translateX(0%)";
        return;
    }

    const maxIndex = Math.max(0, totalCards - visibleCount);
    if (batchSlideIndex > maxIndex) {
        batchSlideIndex = maxIndex;
    }

    const firstCard = newBatchGrid.querySelector(".batch-card");
    const gapPx = 20;
    const stepWidth = firstCard ? firstCard.getBoundingClientRect().width + gapPx : 0;

    newBatchGrid.style.transform = `translateX(-${batchSlideIndex * stepWidth}px)`;
}

function escapeJsString(str) {
    return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function renderNewBatches() {
    if (!newBatchGrid) return;

    const filtered = getFilteredBatches();
    batchSlideIndex = 0;

    if (filtered.length === 0) {
        if (batchSliderWrapper) batchSliderWrapper.classList.remove("has-slider");
        newBatchGrid.style.transform = "translateX(0%)";
        newBatchGrid.innerHTML = `
            <div class="coming-soon-box">
                <span class="coming-soon-badge">Announcement</span>
                <h3>Coming Soon</h3>
                <p>New batch details will be updated here soon.</p>
            </div>
        `;
        return;
    }

    newBatchGrid.innerHTML = filtered.map((batch) => `
        <article class="batch-card">
            <div>
                <div class="batch-top">
                    <span class="batch-category ${batch.type === "computer" ? "computer" : ""}">${batch.badge}</span>
                    <span class="batch-status">${batch.status}</span>
                </div>
                <h3 class="batch-title" style="margin-top: 0.75rem;">${batch.title}</h3>
            </div>

            <div class="batch-details">
                <span><i class="fa-regular fa-calendar-check"></i> ${batch.startDate}</span>
                <span><i class="fa-regular fa-clock"></i> ${batch.timing}</span>
            </div>

            <div class="batch-footer">
                <span class="batch-mode">${batch.mode}</span>
                <button type="button" class="batch-btn" onclick="openJoinModal('${escapeJsString(batch.title)}')">
                    Join Now <i class="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        </article>
    `).join("");

    updateBatchSliderPosition(filtered.length);
}

if (prevBatchBtn) {
    prevBatchBtn.addEventListener("click", () => {
        const total = getFilteredBatches().length;
        const visible = getVisibleCardsCount();
        const maxIndex = Math.max(0, total - visible);
        batchSlideIndex = batchSlideIndex <= 0 ? maxIndex : batchSlideIndex - 1;
        updateBatchSliderPosition(total);
    });
}

if (nextBatchBtn) {
    nextBatchBtn.addEventListener("click", () => {
        const total = getFilteredBatches().length;
        const visible = getVisibleCardsCount();
        const maxIndex = Math.max(0, total - visible);
        batchSlideIndex = batchSlideIndex >= maxIndex ? 0 : batchSlideIndex + 1;
        updateBatchSliderPosition(total);
    });
}

batchTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        activeBatchType = tab.getAttribute("data-type");
        batchTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderNewBatches();
    });
});

window.addEventListener("resize", () => {
    updateBatchSliderPosition(getFilteredBatches().length);
});

renderNewBatches();

// ================= JOIN NOW POPUP & GOOGLE SHEET + LOCAL SAVE =================
const joinModalOverlay = document.getElementById("joinModalOverlay");
const closeJoinModalBtn = document.getElementById("closeJoinModal");
const cancelJoinModalBtn = document.getElementById("cancelJoinModal");
const joinNowForm = document.getElementById("joinNowForm");
const joinSelectedBatch = document.getElementById("joinSelectedBatch");
const joinSuccessMsg = document.getElementById("joinSuccessMsg");
const studentClassInput = document.getElementById("studentClass");

function getSavedJoinRequests() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (err) {
        return [];
    }
}

function saveJoinRequest(entry) {
    const existing = getSavedJoinRequests();
    existing.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

function openJoinModal(batchName = "") {
    if (!joinModalOverlay) return;
    selectedBatchTitle = batchName;

    if (joinSuccessMsg) {
        joinSuccessMsg.classList.remove("show");
    }
    if (joinSelectedBatch) {
        joinSelectedBatch.textContent = batchName
            ? `Batch: ${batchName}`
            : "Fill in your details to request admission.";
    }
    if (studentClassInput && batchName && !studentClassInput.value) {
        studentClassInput.placeholder = batchName;
    }

    joinModalOverlay.classList.add("active");
    joinModalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeJoinModal() {
    if (!joinModalOverlay) return;
    joinModalOverlay.classList.remove("active");
    joinModalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

if (closeJoinModalBtn) {
    closeJoinModalBtn.addEventListener("click", closeJoinModal);
}

if (cancelJoinModalBtn) {
    cancelJoinModalBtn.addEventListener("click", closeJoinModal);
}

if (joinModalOverlay) {
    joinModalOverlay.addEventListener("click", (e) => {
        if (e.target === joinModalOverlay) {
            closeJoinModal();
        }
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && joinModalOverlay && joinModalOverlay.classList.contains("active")) {
        closeJoinModal();
    }
});

if (joinNowForm) {
    joinNowForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const submitBtn = joinNowForm.querySelector(".join-submit-btn");
        if (submitBtn) {
            submitBtn.disabled = true;
        }

        const record = {
            id: Date.now(),
            batch: selectedBatchTitle || "General Enquiry",
            name: document.getElementById("studentName").value.trim(),
            fatherName: document.getElementById("fatherName").value.trim(),
            className: document.getElementById("studentClass").value.trim(),
            phone: document.getElementById("studentPhone").value.trim(),
            address: document.getElementById("studentAddress").value.trim(),
            savedAt: new Date().toLocaleString()
        };

        // Local backup
        saveJoinRequest(record);

        try {
            if (GOOGLE_SHEET_WEB_APP_URL && !GOOGLE_SHEET_WEB_APP_URL.includes("https://script.google.com/macros/s/AKfycbwpA4CgjPMl92xExSqPc_wChP7AEEDlG0ur5NeQd_d-LL97s_rk_o9AnAu7KIMkwtMCPA/exec")) {
                await fetch(GOOGLE_SHEET_WEB_APP_URL, {
                    method: "POST",
                    mode: "no-cors",
                    headers: {
                        "Content-Type": "text/plain;charset=utf-8"
                    },
                    body: JSON.stringify(record)
                });
            }

            if (joinSuccessMsg) {
                joinSuccessMsg.classList.add("show");
            }

            setTimeout(() => {
                joinNowForm.reset();
                if (joinSuccessMsg) {
                    joinSuccessMsg.classList.remove("show");
                }
                closeJoinModal();
            }, 1500);
        } catch (error) {
            console.error("Error saving to Google Sheet:", error);
            if (joinSuccessMsg) {
                joinSuccessMsg.classList.add("show");
            }
            setTimeout(() => {
                joinNowForm.reset();
                if (joinSuccessMsg) {
                    joinSuccessMsg.classList.remove("show");
                }
                closeJoinModal();
            }, 1500);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
            }
        }
    });
}

// ================= INTERACTIVE TEACHERS CAROUSEL =================
const facultyMembers = [
    {
        name: "Teacher Name 1",
        subject: "Mathematics",
        course: "Class 8 – 12 (CBSE & BSEB)",
        meta: "M.Sc. Mathematics • 6+ Yrs Exp.",
        bio: "Step-by-step concept clarity, board exam problem solving, and regular practice tests.",
        photo: "images/teacher-1.jpg",
        fallback: "https://placehold.co/600x800/e2e8f0/1e293b?text=Teacher+1+(3:4)"
    },
    {
        name: "Teacher Name 2",
        subject: "Physics & Science",
        course: "Class 8 – 12 (CBSE & BSEB)",
        meta: "M.Sc. Physics • 5+ Yrs Exp.",
        bio: "Focused on core concepts, numericals, and strong exam fundamentals.",
        photo: "images/teacher-2.jpg",
        fallback: "https://placehold.co/600x800/e2e8f0/1e293b?text=Teacher+2+(3:4)"
    },
    {
        name: "Teacher Name 3",
        subject: "Chemistry & Core Subjects",
        course: "Class 9 – 12 (CBSE & BSEB)",
        meta: "M.Sc. / B.Ed. • 5+ Yrs Exp.",
        bio: "Structured notes, chapter revision, and consistent test evaluation.",
        photo: "images/teacher-3.jpg",
        fallback: "https://placehold.co/600x800/e2e8f0/1e293b?text=Teacher+3+(3:4)"
    },
    {
        name: "Teacher Name 4",
        subject: "Computer Lab & Practicals",
        course: "Computer Training Batch",
        meta: "BCA / ADCA • 4+ Yrs Exp.",
        bio: "Hands-on training in office applications, typing, and practical computer skills.",
        photo: "images/teacher-4.jpg",
        fallback: "https://placehold.co/600x800/e2e8f0/1e293b?text=Teacher+4+(3:4)"
    }
];

const facultyDeck = document.getElementById("facultyDeck");
const facultyPrevBtn = document.getElementById("facultyPrevBtn");
const facultyNextBtn = document.getElementById("facultyNextBtn");
const facultyDots = document.getElementById("facultyDots");
const facultyActiveDetails = document.getElementById("facultyActiveDetails");

const activeTeacherSubject = document.getElementById("activeTeacherSubject");
const activeTeacherName = document.getElementById("activeTeacherName");
const activeTeacherCourse = document.getElementById("activeTeacherCourse");
const activeTeacherMeta = document.getElementById("activeTeacherMeta");
const activeTeacherBio = document.getElementById("activeTeacherBio");

let activeFacultyIndex = 0;

function getCircularOffset(index, current, total) {
    let diff = index - current;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
}

function updateActiveTeacherInfo(member) {
    if (!facultyActiveDetails) return;

    facultyActiveDetails.classList.add("fade-swap");
    setTimeout(() => {
        if (activeTeacherSubject) activeTeacherSubject.textContent = member.subject;
        if (activeTeacherName) activeTeacherName.textContent = member.name;
        if (activeTeacherCourse) activeTeacherCourse.textContent = `Course: ${member.course}`;
        if (activeTeacherMeta) activeTeacherMeta.textContent = member.meta;
        if (activeTeacherBio) activeTeacherBio.textContent = member.bio;
        facultyActiveDetails.classList.remove("fade-swap");
    }, 110);
}

function renderFacultyCarousel() {
    if (!facultyDeck || facultyMembers.length === 0) return;

    const total = facultyMembers.length;
    const isMobile = window.innerWidth <= 768;
    const stepX = isMobile ? 68 : 135;

    facultyDeck.innerHTML = facultyMembers.map((member, idx) => {
        const offset = getCircularOffset(idx, activeFacultyIndex, total);
        let posClass = "is-hidden";
        let transform = `translateX(${offset * stepX}px) scale(0.72)`;

        if (offset === 0) {
            posClass = "is-center";
            transform = `translateX(0px) scale(1.06)`;
        } else if (Math.abs(offset) === 1) {
            posClass = "is-side";
            transform = `translateX(${offset * stepX}px) scale(0.88)`;
        } else if (Math.abs(offset) === 2) {
            posClass = "is-far";
            transform = `translateX(${offset * stepX}px) scale(0.75)`;
        }

        return `
            <div
                class="faculty-slide-card ${posClass}"
                style="transform: ${transform};"
                onclick="selectFacultyMember(${idx})"
                title="${member.name} - ${member.subject}"
            >
                <img
                    src="${member.photo}"
                    alt="${member.name}"
                    onerror="this.src='${member.fallback}'"
                >
            </div>
        `;
    }).join("");

    updateActiveTeacherInfo(facultyMembers[activeFacultyIndex]);

    if (facultyDots) {
        facultyDots.innerHTML = facultyMembers.map((_, idx) => `
            <button
                type="button"
                class="faculty-dot ${idx === activeFacultyIndex ? "active" : ""}"
                onclick="selectFacultyMember(${idx})"
                aria-label="Select Teacher ${idx + 1}"
            ></button>
        `).join("");
    }
}

function selectFacultyMember(index) {
    const total = facultyMembers.length;
    activeFacultyIndex = ((index % total) + total) % total;
    renderFacultyCarousel();
}

if (facultyPrevBtn) {
    facultyPrevBtn.addEventListener("click", () => {
        selectFacultyMember(activeFacultyIndex - 1);
    });
}

if (facultyNextBtn) {
    facultyNextBtn.addEventListener("click", () => {
        selectFacultyMember(activeFacultyIndex + 1);
    });
}

window.addEventListener("resize", renderFacultyCarousel);

renderFacultyCarousel();

//footer
const footerYearEl = document.getElementById("footerYear");
if (footerYearEl) {
    footerYearEl.textContent = new Date().getFullYear();
}