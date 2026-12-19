// navbar
    (function initPageShell() {
            const siteHeader = document.getElementById("siteHeader") || document.querySelector(".site-header");
            const navMenu = document.getElementById("navMenu");
            const navHamburgerBtn = document.getElementById("navHamburgerBtn");
            const navHamburgerIcon = document.getElementById("navHamburgerIcon");
            const navCloseBtn = document.getElementById("navCloseBtn");
            const navBackdrop = document.getElementById("navBackdrop");
            const themeToggleBtn = document.getElementById("themeToggleBtn");
            const themeIcon = document.getElementById("themeIcon");
            const themeLabel = document.getElementById("themeLabel");
            const footerYearEl = document.getElementById("footerYear");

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
            document.querySelectorAll("#navMenu .nav-link").forEach((link) => link.addEventListener("click", closeNavDrawer));

            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape" && isDrawerOpen()) closeNavDrawer();
            });

            window.addEventListener("resize", () => {
                if (window.innerWidth > 920 && isDrawerOpen()) closeNavDrawer();
            });

            function syncThemeLabel() {
                const isDark = document.body.classList.contains("dark-mode") || document.documentElement.getAttribute("data-theme") === "dark";
                if (themeIcon) themeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
                if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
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

            if (localStorage.getItem("rootsTheme") === "dark") {
                document.body.classList.add("dark-mode");
                document.documentElement.setAttribute("data-theme", "dark");
            }
            syncThemeLabel();

            function handleNavbarScroll() {
                if (!siteHeader) return;
                siteHeader.classList.toggle("scrolled", window.scrollY > 35);
            }

            window.addEventListener("scroll", handleNavbarScroll, { passive: true });
            handleNavbarScroll();

            if (footerYearEl) footerYearEl.textContent = new Date().getFullYear();
        })();
        
const rcStudyTree = [
  {
    id: "ncert-books",
    title: "NCERT Books",
    subtitle: "Class 8 se 12 tak sabhi classes aur subjects ki NCERT books",
    icon: "📘",
    children: [
      {
        id: "class-8",
        title: "Class 8",
        subtitle: "Class 8 NCERT All Subjects",
        icon: "🎓",
        children: [
          
        ]
      },
      {
        id: "class-9",
        title: "Class 9",
        subtitle: "Class 9 NCERT All Subjects",
        icon: "🎓",
        children: [
          {
            id: "c9-science",
            title: "Science",
            subtitle: "Class 9 Science NCERT",
            icon: "🧪",
            files: [{ name: "Class 9 Science NCERT Book PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }]
          },
          {
            id: "c9-maths",
            title: "Mathematics",
            subtitle: "Class 9 Mathematics NCERT",
            icon: "📐",
            files: [{ name: "Class 9 Mathematics NCERT Book PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }]
          },
          {
            id: "c9-sst",
            title: "Social Science",
            subtitle: "Class 9 Social Science NCERT",
            icon: "🗺️",
            children: [
          {
            id: "c9-sst-history",
            title: "History",
            subtitle: "India and the Contemporary World - I",
            icon: "🏛️",
            files: [
            { name: "Class 9 History NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "c9-sst-geography",
            title: "Geography",
            subtitle: "Contemporary India - I",
            icon: "🗺️",
            files: [
            { name: "Class 9 Geography NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "c9-sst-civics",
            title: "Political Science",
            subtitle: "Democratic Politics - I",
            icon: "⚖️",
            files: [
            { name: "Class 9 Political Science NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "c9-sst-economics",
            title: "Economics",
            subtitle: "Economics",
            icon: "📊",
            files: [
            { name: "Class 9 Economics NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
            ]
          }
          ]
        }
        ]
      },
      {
        id: "class-10",
        title: "Class 10",
        subtitle: "Class 10 NCERT All Subjects",
        icon: "🎓",
        children: [
          {
            id: "c10-science",
            title: "Science",
            subtitle: "Class 10 Science NCERT",
            icon: "⚗️",
            files: [{ name: "Class 10 Science NCERT Book PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }]
          },
          {
            id: "c10-maths",
            title: "Mathematics",
            subtitle: "Class 10 Mathematics NCERT",
            icon: "📐",
            files: [{ name: "Class 10 Mathematics NCERT Book PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }]
          },
          {
            id: "c10-sst",
            title: "Social Science",
            subtitle: "Class 10 Social Science NCERT",
            icon: "🌍",
            children: [
            {
              id: "c10-sst-history",
              title: "History",
              subtitle: "India and the Contemporary World - II",
              icon: "🏛️",
              files: [
              { name: "Class 10 History NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
              ]
            },
            {
              id: "c10-sst-geography",
              title: "Geography",
              subtitle: "Contemporary India - II",
              icon: "🗺️",
              files: [
              { name: "Class 10 Geography NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
              ]
            },
            {
              id: "c10-sst-civics",
              title: "Political Science",
              subtitle: "Democratic Politics - II",
              icon: "⚖️",
              files: [
              { name: "Class 10 Political Science NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
              ]
            },
            {
              id: "c10-sst-economics",
              title: "Economics",
              subtitle: "Understanding Economic Development",
              icon: "📊",
              files: [
              { name: "Class 10 Economics NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
              ]
            }
          ]
          }
        ]
      },
      {
        id: "class-11",
        title: "Class 11",
        subtitle: "Class 11 NCERT All Subjects",
        icon: "🎓",
        children: [
          {
            id: "c11-physics",
            title: "Physics",
            subtitle: "Class 11 Physics NCERT",
            icon: "⚡",
            files: [
              { name: "Class 11 Physics Part 1 PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" },
              { name: "Class 11 Physics Part 2 PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "c11-chemistry",
            title: "Chemistry",
            subtitle: "Class 11 Chemistry NCERT",
            icon: "🧪",
            files: [
              { name: "Class 11 Chemistry Part 1 PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" },
              { name: "Class 11 Chemistry Part 2 PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "c11-maths",
            title: "Mathematics",
            subtitle: "Class 11 Mathematics NCERT",
            icon: "📐",
            files: [{ name: "Class 11 Mathematics NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }]
          },
          {
            id: "c11-biology",
            title: "Biology",
            subtitle: "Class 11 Biology NCERT",
            icon: "🧬",
            files: [{ name: "Class 11 Biology NCERT PDF", meta: "PDF • NCERT", url: "PASTE_ID_HERE" }]
          }
        ]
      },
      {
        id: "class-12",
        title: "Class 12",
        subtitle: "Class 12 NCERT All Subjects",
        icon: "🎓",
        children: [
          {
            id: "c12-physics",
            title: "Physics",
            subtitle: "Class 12 Physics NCERT",
            icon: "⚡",
            files: [
              { name: "Class 12 (Physics) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1QlrmuvQ9thbebAZAWTFKL9XijCULf76S/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1I5lksIWouNOi_q0enmK_PaBUuMjiqJ7Y/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1b4iUxN88wOUkZvzJLSU9A_5UdBQrJG0N/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1uG1llw00bn48FqbT68GwF-u3W67GwnJe/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1rLGXoFkBgd6MQW0Ofu_mniSkDFijhqtn/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1gwy_1tUTCgwewgIg3nh1FRw9JSwNUm0a/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1DVaDXf7WM4cOFInNN2jC65_tUFQsqndL/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 8", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1hZR-WJyucH-tZQX9B03Z2dsH8bG0K1KO/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 9", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/16U1MIBa8jIM2Xfot2SzKMDUCNFrysske/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 10", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1pEnshJB6cTI66VULZMY5uEV4hYKA0dQy/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 11", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1P2ZfJwX8Iw4WEq_cO82WYnLRTNwYi_G_/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 12", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1uTlUeTDhWHB22r_OiaV6iEkbM7zHtwDv/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 13", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1rcS6olLJCdMtE0K7Cc0AyzlsPUpVwcN3/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 14", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1z8x5WdtFs3EBYA27z6ylYqxAbxje4psF/view?usp=drivesdk" },
              { name: "Class 12 (Physics) Chapter 15", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1NgRpanC6ZIUFrxv39oA9ZsLLRjA4VhJ7/view?usp=drivesdk" }
            ]
          },
          {
            id: "c12-chemistry",
            title: "Chemistry",
            subtitle: "Class 12 Chemistry NCERT",
            icon: "🧪",
            files: [
              { name: "Class 12 (Chemistry) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1JSAzfBg6EGKVoXSBdz53uiDNw8M8FZR3/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1xtlnLybo4MDtm9ustepoM-soh6zDgqJr/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1dpC2Me0KHcRr-J72LCtmGkq3lG1JBxUb/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1eOYSL1jaAL0hBAJLJDS8b5IaxK1Dwzt5/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1M8ubU9XETqQzNVKMYv4EO9z6MvMA8Q5j/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1-AfdJJ50owhdsW5MFGnT5rN4GIlwKaM6/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1keIWkCLP7AHUfQG72q2PVs1noSeb1hUs/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 8", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1DDDRjH7EQJOnnMfLfIa-APj-NDwJ6SA_/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 9", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1OmVX3LITv-dTFyPOBfj5ImEF8XP5zftC/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 10", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/14YIWcEP6sVjr0Hv8i6-CZDG4epLjJ_aH/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 11", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1tyOsqepW2AzkUcNr6Y6YkLSiXbZ9qRuM/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 12", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1sRheBh6CvB1vewVkuQHGmazWmk9PEn_K/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 13", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1_XUsQ-0FoKp8DmCDV-aH6s4tnnfJMOJJ/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 14", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1euLkGwBqPzOg5oIMWXtSxf55MnGaYykr/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 15", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1Q_I67HjMdBWghtNVdS2mufZY5rsJdCCh/view?usp=drivesdk" },
              { name: "Class 12 (Chemistry) Chapter 16", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1aJe6F6AQUrXLvrxpq7-KBUUYvnmpMmIz/view?usp=drivesdk" }
            ]
          },
          {
            id: "c12-maths",
            title: "Mathematics",
            subtitle: "Class 12 Mathematics NCERT",
            icon: "📐",
            files: [
              { name: "Class 12 (Maths) Chapter 1", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1RZmzwEzgc313yvSmYbZSMoOMogd_i6pS/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 2", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1noUH-zB-vz0iHjFikKm2gCUO0xMopMkz/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 3", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1xtDRrdM19CO3MTf0PXuP8f8jf643rFjB/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 4", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1la_fO3ED5sD3gWGFE8CJca7hcMJUtrpq/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 5", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1-rXzgQ_hNmVL3Mub3bk2yS5bkBziTzuU/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 6", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1S7NDxoE062E2eVUEssBU8hzDZqjcK0Fr/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 7", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1uWmUNjxQe_YY4odkz7PcZWqGKpdIBwzj/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 8", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1hvTbcMJVVi6JZnTLWyLI08kroF2UcMM6/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 9", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1pTcU1DkaO0Xy530fryBLzfoGFxByZ7yx/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 10", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1Z1dLSPZ6UlsrxxzZt5q48G2l_g89ZTkw/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 11", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1i_iMz1Zrjd_zj0s_Tvfygz6tQq4SeGk5/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 12", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1veer1q3Dav3VQrnc4JDkmFGKDAUV2g3q/view?usp=drivesdk" },
              { name: "Class 12 (Maths) Chapter 13", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/17S0QtwtNJQuFlWB0UqHUxFPLJ1Nr2hlc/view?usp=drivesdk" }
            ]
          },
          {
            id: "c12-biology",
            title: "Biology",
            subtitle: "Class 12 Biology NCERT",
            icon: "🧬",
            files: [{ name: "Class 12 (Biology) Chapter 1 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1HbY71E2ckCIBoLO_dDavh2gkn8NaTtS8/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 2 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1AYCHy-N20nyaqN_mhOKy2mAh8jjAb4Ie/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 3 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1sziBxX2KHNYRe6NmEtmLKNxS2fO1jqYK/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 4 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1UPZkiry2guS4KMci8kvfHS3bTYc7AG4j/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 5 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/15ZB89f6XqPO9zwusnfxnHJMUWAlK8WMj/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 6 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1yh7okbzIB1uxyYcrUOpPA3C3dr1ZrXM0/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 7 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1AK8sCRbway9opkaeHY3f52ehZcoZjIT-/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 8 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1h9X9F0GX8EPlhJfTaxNRZj_AidEaZ3ZQ/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 9 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1uh9VkUSafoMnLMysilEpEvNjvGPgsHs7/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 10 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1OCi-szWzjXxiopLefIV0R33taKDKBQ0C/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 11 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1sGBnaEcEzUfYZYmgkRQDftrLxONTDYlF/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 12 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1shQFwudTwLJbwCuCYCqMAqqXFlpHl2pw/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 13 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1UjL1S2siC1vvqum7Y4yLXEvRF6nrXu1w/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 14 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1GvYP80gLLYzUNnhASSZjN7Pdh7ETbkh4/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 15 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1p9Tmel42FyEApYEcIEZVhimukb5TGyf3/view?usp=drivesdk" },
              { name: "Class 12 (Biology) Chapter 16 ", meta: "PDF • NCERT", url: "https://drive.google.com/file/d/1aOaFHcizdxYCPj-odXYmC-eG-nXgyRU5/view?usp=drivesdk" }
            ]
          }
        ]
      }
    ]
  },
//*model paper 
  {
    id: "model-paper",
    title: "Model Paper",
    subtitle: "Class 10 & 12 Model Papers",
    icon: "📝",
    children: [
      {
        id: "mp-class-12",
        title: "Class 12 Model Paper",
        subtitle: "Class 12 Practice Sets (Year-wise)",
        icon: "📄",
        children: [
          {
            id: "mp-c12-2021",
            title: "2021",
            subtitle: "Class 12 Model Paper 2021",
            icon: "📅",
            files: [
              { name: "Class 12 Physics Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Chemistry Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Maths Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Biology Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 English Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Hindi Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c12-2022",
            title: "2022",
            subtitle: "Class 12 Model Paper 2022",
            icon: "📅",
            files: [
              { name: "Class 12 Physics Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Chemistry Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Maths Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Biology Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 English Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Hindi Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c12-2023",
            title: "2023",
            subtitle: "Class 12 Model Paper 2023",
            icon: "📅",
            files: [
              { name: "Class 12 Physics Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Chemistry Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Maths Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Biology Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 English Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Hindi Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c12-2024",
            title: "2024",
            subtitle: "Class 12 Model Paper 2024",
            icon: "📅",
            files: [
              { name: "Class 12 Physics Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Chemistry Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Maths Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Biology Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 English Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Hindi Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c12-2025",
            title: "2025",
            subtitle: "Class 12 Model Paper 2025",
            icon: "📅",
            files: [
              { name: "Class 12 Physics Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Chemistry Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Maths Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Biology Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 English Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Hindi Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c12-2026",
            title: "2026",
            subtitle: "Class 12 Model Paper 2026",
            icon: "📅",
            files: [
              { name: "Class 12 Physics Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Chemistry Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Maths Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Biology Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 English Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Hindi Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c12-2027",
            title: "2027",
            subtitle: "Class 12 Model Paper 2027",
            icon: "📅",
            files: [
              { name: "Class 12 Physics Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Chemistry Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Maths Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Biology Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 English Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 12 Hindi Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          }
        ]
      },
      {
        id: "mp-class-10",
        title: "Class 10 Model Paper",
        subtitle: "Class 10 Practice Sets (Year-wise)",
        icon: "📄",
        children: [
          {
            id: "mp-c10-2021",
            title: "2021",
            subtitle: "Class 10 Model Paper 2021",
            icon: "📅",
            files: [
              { name: "Class 10 Science Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Maths Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Social Science Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Hindi Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 English Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Sanskrit Model Set 2021", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c10-2022",
            title: "2022",
            subtitle: "Class 10 Model Paper 2022",
            icon: "📅",
            files: [
              { name: "Class 10 Science Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Maths Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Social Science Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Hindi Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 English Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Sanskrit Model Set 2022", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c10-2023",
            title: "2023",
            subtitle: "Class 10 Model Paper 2023",
            icon: "📅",
            files: [
              { name: "Class 10 Science Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Maths Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Social Science Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Hindi Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 English Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Sanskrit Model Set 2023", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c10-2024",
            title: "2024",
            subtitle: "Class 10 Model Paper 2024",
            icon: "📅",
            files: [
              { name: "Class 10 Science Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Maths Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Social Science Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Hindi Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 English Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Sanskrit Model Set 2024", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c10-2025",
            title: "2025",
            subtitle: "Class 10 Model Paper 2025",
            icon: "📅",
            files: [
              { name: "Class 10 Science Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Maths Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Social Science Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Hindi Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 English Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Sanskrit Model Set 2025", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c10-2026",
            title: "2026",
            subtitle: "Class 10 Model Paper 2026",
            icon: "📅",
            files: [
              { name: "Class 10 Science Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Maths Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Social Science Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Hindi Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 English Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Sanskrit Model Set 2026", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          },
          {
            id: "mp-c10-2027",
            title: "2027",
            subtitle: "Class 10 Model Paper 2027",
            icon: "📅",
            files: [
              { name: "Class 10 Science Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Maths Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Social Science Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Hindi Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 English Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" },
              { name: "Class 10 Sanskrit Model Set 2027", meta: "PDF • Model Paper", url: "PASTE_ID_HERE" }
            ]
          }
        ]
      }
    ]
  },   
//* Question Bank
  {
    id: "question-bank",
    title: "Question Bank",
    subtitle: "Previous Year Questions & Important Sets",
    icon: "🗂️",
    children: [
      {
        id: "qb-class-12",
        title: "Class 12 Question Bank",
        subtitle: "Class 12 PYQ & VVI Questions",
        icon: "📌",
        files: [{ name: "Class 12 Science Question Bank PDF", meta: "PDF • PYQ", url: "PASTE_ID_HERE" }]
      },
      {
        id: "qb-class-10",
        title: "Class 10 Question Bank",
        subtitle: "Class 10 PYQ & VVI Questions",
        icon: "📌",
        files: [{ name: "Class 10 All Subjects Question Bank PDF", meta: "PDF • PYQ", url: "PASTE_ID_HERE" }]
      }
    ]
  }
];

let pathStack = [];
let rcPdfModalOpenedByHistory = false;

const viewIconSvg = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
`;

const downloadIconSvg = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
`;

function extractDriveId(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === "PASTE_ID_HERE" || trimmed === "#") return null;

  const matchD = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (matchD && matchD[1]) return matchD[1];

  const matchId = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (matchId && matchId[1]) return matchId[1];

  if (/^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) return trimmed;

  return null;
}

function getDriveUrls(file) {
  const raw = (file.url || "").trim();
  const driveId = extractDriveId(raw);

  if (driveId) {
    return {
      viewerUrl: `https://drive.google.com/file/d/${driveId}/preview`,
      downloadUrl: `https://drive.usercontent.google.com/download?id=${driveId}&export=download`
    };
  }

  const isValid = raw && raw !== "#" && !raw.includes("PASTE_ID_HERE");
  return {
    viewerUrl: isValid ? raw : "#",
    downloadUrl: isValid ? raw : "#"
  };
}

function ensurePdfModal() {
  if (document.getElementById("rcPdfReaderModal")) return;

  const modal = document.createElement("div");
  modal.id = "rcPdfReaderModal";
  modal.style.cssText = "position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;background:rgba(9,13,22,0.92);backdrop-filter:blur(6px);";

  modal.innerHTML = `
    <style>
      @keyframes rcSpin { to { transform: rotate(360deg); } }
    </style>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:#0f172a;color:#f8fafc;border-bottom:1px solid #1e293b;">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <span style="background:#4f46e5;color:#fff;font-size:11px;font-weight:800;padding:3px 8px;border-radius:6px;flex-shrink:0;">PDF</span>
        <strong id="rcPdfModalTitle" style="font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Study Material</strong>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
        <button type="button" id="rcPdfModalDownloadBtn" style="display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:8px;border:none;background:#16a34a;color:#fff;font-size:13px;font-weight:700;cursor:pointer;">
          ${downloadIconSvg} <span>Download</span>
        </button>
        <button type="button" onclick="closeRcPdfModal()" style="width:34px;height:34px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:16px;font-weight:700;cursor:pointer;" title="Close">✕</button>
      </div>
    </div>
    <div style="flex:1;position:relative;background:#111827;">
      <div id="rcPdfLoadingBox" style="position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#111827;color:#e2e8f0;font-size:14px;font-weight:600;">
        <div style="width:34px;height:34px;border:3px solid rgba(129,140,248,0.25);border-top-color:#818cf8;border-radius:50%;animation:rcSpin 0.8s linear infinite;"></div>
        <span>Loading PDF...</span>
      </div>
      <iframe id="rcPdfModalFrame" src="" style="width:100%;height:100%;border:0;display:block;position:relative;z-index:1;" allow="autoplay"></iframe>
    </div>
  `;

  document.body.appendChild(modal);

  const frameEl = document.getElementById("rcPdfModalFrame");
  const loadingBox = document.getElementById("rcPdfLoadingBox");
  if (frameEl && loadingBox) {
    frameEl.addEventListener("load", () => {
      if (frameEl.getAttribute("src")) {
        loadingBox.style.display = "none";
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeRcPdfModal();
  });
}

function hidePdfModalUi() {
  const modal = document.getElementById("rcPdfReaderModal");
  const frameEl = document.getElementById("rcPdfModalFrame");
  const loadingBox = document.getElementById("rcPdfLoadingBox");
  if (modal) modal.style.display = "none";
  if (frameEl) frameEl.src = "";
  if (loadingBox) loadingBox.style.display = "flex";
  document.body.style.overflow = "";
}

function openRcPdfModal(title, viewerUrl, downloadUrl) {
  if (!viewerUrl || viewerUrl === "#") {
    alert("PDF link is not available yet.");
    return;
  }
  ensurePdfModal();
  const modal = document.getElementById("rcPdfReaderModal");
  const titleEl = document.getElementById("rcPdfModalTitle");
  const frameEl = document.getElementById("rcPdfModalFrame");
  const loadingBox = document.getElementById("rcPdfLoadingBox");
  const dlBtn = document.getElementById("rcPdfModalDownloadBtn");

  if (modal.style.display !== "flex") {
    try {
      history.pushState({ rcPdfViewerOpen: true }, "");
      rcPdfModalOpenedByHistory = true;
    } catch (_) {
      rcPdfModalOpenedByHistory = false;
    }
  }

  titleEl.textContent = title || "Study Material PDF";
  if (loadingBox) loadingBox.style.display = "flex";
  frameEl.src = viewerUrl;
  dlBtn.onclick = () => triggerDirectDownload(downloadUrl, title);
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeRcPdfModal() {
  const modal = document.getElementById("rcPdfReaderModal");
  if (!modal || modal.style.display !== "flex") return;

  if (rcPdfModalOpenedByHistory) {
    rcPdfModalOpenedByHistory = false;
    hidePdfModalUi();
    history.back();
  } else {
    hidePdfModalUi();
  }
}

function triggerDirectDownload(downloadUrl, fileName) {
  if (!downloadUrl || downloadUrl === "#") {
    alert("PDF link is not available yet.");
    return;
  }

  const link = document.createElement("a");
  link.href = downloadUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  if (fileName) {
    link.setAttribute("download", `${fileName}.pdf`);
  }
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function renderPdfRow(file, subtitleText) {
  const { viewerUrl, downloadUrl } = getDriveUrls(file);
  const isReady = viewerUrl !== "#";
  const safeName = (file.name || "Study Material").replace(/'/g, "\\'");
  const safeViewer = viewerUrl.replace(/'/g, "\\'");
  const safeDownload = downloadUrl.replace(/'/g, "\\'");

  return `
    <div class="rc-sm-file">
      <div class="rc-sm-file-left">
        <span class="rc-sm-tag">PDF</span>
        <div>
          <div class="rc-sm-file-name">${file.name}</div>
          <div class="rc-sm-file-meta">${subtitleText || file.meta || "Study Material"}</div>
        </div>
      </div>
      <div class="rc-sm-actions">
        <button
          type="button"
          onclick="${isReady ? `openRcPdfModal('${safeName}', '${safeViewer}', '${safeDownload}')` : "alert('PDF link is not available yet.')"}"
          class="rc-sm-icon-btn"
          title="View PDF"
          aria-label="View PDF"
        >
          ${viewIconSvg}
        </button>
        <button
          type="button"
          onclick="${isReady ? `triggerDirectDownload('${safeDownload}', '${safeName}')` : "alert('PDF link is not available yet.')"}"
          class="rc-sm-icon-btn dl"
          title="Download PDF"
          aria-label="Download PDF"
        >
          ${downloadIconSvg}
        </button>
      </div>
    </div>
  `;
}

function getEls() {
  return {
    breadcrumbEl: document.getElementById("rcBreadcrumb"),
    itemsContainerEl: document.getElementById("rcItemsContainer"),
    searchInputEl: document.getElementById("rcSearchInput")
  };
}

function getCurrentFolders() {
  if (pathStack.length === 0) return rcStudyTree;
  return pathStack[pathStack.length - 1].children || [];
}

function getCurrentFiles() {
  if (pathStack.length === 0) return [];
  return pathStack[pathStack.length - 1].files || [];
}

function countSubItems(folder) {
  const fCount = folder.children ? folder.children.length : 0;
  const pCount = folder.files ? folder.files.length : 0;
  const parts = [];
  if (fCount) parts.push(`${fCount} folder${fCount > 1 ? "s" : ""}`);
  if (pCount) parts.push(`${pCount} PDF${pCount > 1 ? "s" : ""}`);
  return parts.join(" • ") || "Empty";
}

function getFolderHash(stack) {
  if (!stack || stack.length === 0) return "";
  return `#folder=${encodeURIComponent(stack.map((item) => item.id).join("/"))}`;
}

function syncUrlWithPathStack(replace = false) {
  const hash = getFolderHash(pathStack);
  const targetUrl = `${window.location.pathname}${window.location.search}${hash}`;

  try {
    if (window.location.hash !== hash) {
      if (replace) {
        history.replaceState({ rcFolderHash: hash }, "", targetUrl);
      } else {
        history.pushState({ rcFolderHash: hash }, "", targetUrl);
      }
    }
  } catch (_) {
    window.location.hash = hash;
  }
}

function restorePathFromUrl() {
  const rawHash = window.location.hash || "";
  const match = rawHash.match(/^#folder=(.+)$/);

  if (!match) {
    pathStack = [];
    renderView();
    return;
  }

  const ids = decodeURIComponent(match[1]).split("/").filter(Boolean);
  let currentList = rcStudyTree;
  const restored = [];

  for (const id of ids) {
    const found = currentList.find((item) => item.id === id);
    if (!found) break;
    restored.push(found);
    currentList = found.children || [];
  }

  pathStack = restored;
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  renderView();
}

function openFolderById(id) {
  const target = getCurrentFolders().find((item) => item.id === id);
  if (!target) return;
  pathStack.push(target);
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  syncUrlWithPathStack(false);
  renderView();
}

function jumpToLevel(index) {
  pathStack = index < 0 ? [] : pathStack.slice(0, index + 1);
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  syncUrlWithPathStack(false);
  renderView();
}

function renderBreadcrumb() {
  const { breadcrumbEl } = getEls();
  if (!breadcrumbEl) return;

  let html = `<button type="button" class="rc-sm-crumb ${pathStack.length === 0 ? "active" : ""}" onclick="jumpToLevel(-1)">All Materials</button>`;
  pathStack.forEach((node, idx) => {
    const isLast = idx === pathStack.length - 1;
    html += `<span class="rc-sm-sep">/</span>`;
    html += `<button type="button" class="rc-sm-crumb ${isLast ? "active" : ""}" onclick="jumpToLevel(${idx})">${node.title}</button>`;
  });
  breadcrumbEl.innerHTML = html;
}

function renderView() {
  renderBreadcrumb();
  const { itemsContainerEl } = getEls();
  if (!itemsContainerEl) return;

  const folders = getCurrentFolders();
  const files = getCurrentFiles();
  let html = "";

  if (pathStack.length > 0) {
    const currentNode = pathStack[pathStack.length - 1];
    html += `
      <div class="rc-sm-toolbar">
        <button type="button" class="rc-sm-back" onclick="jumpToLevel(${pathStack.length - 2})">← Back</button>
        <span class="rc-sm-meta-pill">${currentNode.title} • ${countSubItems(currentNode)}</span>
      </div>
    `;
  }

  if (folders.length > 0) {
    html += `<div class="rc-sm-grid">` + folders.map((f) => `
      <div class="rc-sm-card" role="button" tabindex="0" onclick="openFolderById('${f.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openFolderById('${f.id}');}">
        <div class="rc-sm-icon">${f.icon || "📁"}</div>
        <div class="rc-sm-body">
          <h3 class="rc-sm-title">${f.title}</h3>
          <p class="rc-sm-sub">${f.subtitle || ""}</p>
          <span class="rc-sm-count">${countSubItems(f)}</span>
        </div>
        <div class="rc-sm-arrow">›</div>
      </div>
    `).join("") + `</div>`;
  }

  if (files.length > 0) {
    html += `<div class="rc-sm-files">` + files.map((file) => renderPdfRow(file)).join("") + `</div>`;
  }

  if (folders.length === 0 && files.length === 0) {
    html += `
      <div class="rc-sm-empty-wrap">
        <div class="rc-sm-empty">No files available in this folder yet.</div>
        <button type="button" class="rc-sm-reset-btn" onclick="jumpToLevel(${pathStack.length - 2})">Go Back</button>
      </div>
    `;
  }

  itemsContainerEl.innerHTML = html;
}

function collectMatches(nodes, trail, query, results) {
  for (const node of nodes) {
    const nextTrail = [...trail, node.title];
    if (node.title.toLowerCase().includes(query) || (node.subtitle || "").toLowerCase().includes(query)) {
      results.push({ kind: "folder", node, trail: nextTrail });
    }
    if (node.files) {
      for (const file of node.files) {
        if (file.name.toLowerCase().includes(query)) {
          results.push({ kind: "file", file, trail: nextTrail });
        }
      }
    }
    if (node.children) {
      collectMatches(node.children, nextTrail, query, results);
    }
  }
}

function handleSearch(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  const { breadcrumbEl, itemsContainerEl } = getEls();

  if (!q) {
    renderView();
    return;
  }

  const matches = [];
  collectMatches(rcStudyTree, [], q, matches);
  if (breadcrumbEl) {
    breadcrumbEl.innerHTML = `<span class="rc-sm-crumb active">Search: "${rawQuery}"</span>`;
  }

  if (!itemsContainerEl) return;

  if (matches.length === 0) {
    itemsContainerEl.innerHTML = `
      <div class="rc-sm-empty-wrap">
        <div class="rc-sm-empty">No results found for "${rawQuery}".</div>
        <button type="button" class="rc-sm-reset-btn" onclick="jumpToLevel(-1)">All Materials</button>
      </div>
    `;
    return;
  }

  itemsContainerEl.innerHTML = `<div class="rc-sm-files">` + matches.map((m) => {
    if (m.kind === "file") {
      return renderPdfRow(m.file, m.trail.join(" / "));
    }
    return `
      <div class="rc-sm-file" role="button" tabindex="0" onclick="openFolderByTrail(${JSON.stringify(m.trail).replace(/"/g, "&quot;")})">
        <div class="rc-sm-file-left">
          <span class="rc-sm-tag folder">FOLDER</span>
          <div>
            <div class="rc-sm-file-name">${m.node.title}</div>
            <div class="rc-sm-file-meta">${m.trail.join(" / ")}</div>
          </div>
        </div>
        <span class="rc-sm-open">Open ›</span>
      </div>
    `;
  }).join("") + `</div>`;
}

function openFolderByTrail(trail) {
  let currentList = rcStudyTree;
  const nextStack = [];
  for (const title of trail) {
    const found = currentList.find((n) => n.title === title);
    if (!found) break;
    nextStack.push(found);
    currentList = found.children || [];
  }
  pathStack = nextStack;
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  syncUrlWithPathStack(false);
  renderView();
}

window.addEventListener("popstate", () => {
  const currentModal = document.getElementById("rcPdfReaderModal");
  if (currentModal && currentModal.style.display === "flex") {
    rcPdfModalOpenedByHistory = false;
    hidePdfModalUi();
    return;
  }
  restorePathFromUrl();
});

window.addEventListener("hashchange", restorePathFromUrl);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", restorePathFromUrl);
} else {
  restorePathFromUrl();
}

(function initRootsCtaSection() {
  const section = document.getElementById("rcJourneyCtaSection");
  if (!section) return;

  section.querySelectorAll("a.rc-cta-btn").forEach((link) => {
    link.addEventListener("click", () => {
      try {
        sessionStorage.setItem("rcLastFrom", "study-materials");
      } catch (_) {}
    });
  });
})();
function toUrlSlug(titleOrId) {
  return String(titleOrId || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getCleanFolderPath(stack) {
  if (!stack || stack.length === 0) return "";
  return stack
    .map((item) => {
      // "Class 12 Model Paper" -> "class-12", "Class 10 Question Bank" -> "class-10"
      const shortTitle = String(item.title || item.id)
        .replace(/\b(model paper|question bank)\b/gi, "")
        .trim();
      return toUrlSlug(shortTitle || item.title || item.id);
    })
    .filter(Boolean)
    .join("/");
}

function syncUrlWithPathStack(replace = false) {
  const cleanPath = getCleanFolderPath(pathStack);
  const basePage = window.location.pathname;
  const nextHash = cleanPath ? `#${cleanPath}` : "";
  const nextUrl = `${basePage}${nextHash}`;

  try {
    if (replace) {
      history.replaceState({ rcCleanPath: cleanPath }, "", nextUrl);
    } else {
      history.pushState({ rcCleanPath: cleanPath }, "", nextUrl);
    }
  } catch (_) {
    window.location.hash = nextHash;
  }
}

function restorePathFromUrl() {
  let rawPath = "";

  // 1) Clean hash (#ncert-books/class-12/physics)
  if (window.location.hash && window.location.hash.length > 1) {
    rawPath = decodeURIComponent(window.location.hash.slice(1)).replace(/^folder=/, "");
  }

  // 2) Purana ?dir=... link fallback
  if (!rawPath) {
    const dirParam = new URLSearchParams(window.location.search).get("dir");
    if (dirParam) rawPath = dirParam;
  }

  if (!rawPath) {
    pathStack = [];
    renderView();
    return;
  }

  const parts = rawPath.split("/").filter(Boolean);
  let currentList = rcStudyTree;
  const restored = [];

  for (const part of parts) {
    const targetSlug = toUrlSlug(part);

    const found = currentList.find((item) => {
      const idSlug = toUrlSlug(item.id);
      const titleSlug = toUrlSlug(item.title);
      const shortTitleSlug = toUrlSlug(
        String(item.title || "").replace(/\b(model paper|question bank)\b/gi, "")
      );
      return (
        idSlug === targetSlug ||
        titleSlug === targetSlug ||
        shortTitleSlug === targetSlug
      );
    });

    if (!found) break;
    restored.push(found);
    currentList = found.children || [];
  }

  pathStack = restored;
  const { searchInputEl } = getEls();
  if (searchInputEl) searchInputEl.value = "";
  renderView();
}