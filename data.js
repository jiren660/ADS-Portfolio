var DEFAULT_PORTFOLIO = {
    defaultsVersion: 3,
    theme: "obsidian",
    hero: {
        introLabel: "BS Computer Science",
        name: "Hello, I am Kim!",
        tagline: "Aspiring Web & System Developer",
        bio: "Welcome to my portfolio website. I am a computer science student from Zamboanga City who enjoys building practical web applications and database-driven systems.",
        btnProjectsText: "View Projects",
        btnContactText: "Contact Me",
        photo: "assets/kimberly.png"
    },
    about: {
        title: "About Me",
        p1: "Hi, I am Kim Natividad, a BS Computer Science student at Western Mindanao State University (WMSU) in Zamboanga City. I enjoy coding websites and learning software development from front-end design to back-end logic.",
        p2: "My main focus is on web development and information systems. I enjoy creating practical solutions that help organize data, streamline workflows, and solve real-world problems."
    },
    profile: {
        fullName: "Kim Natividad",
        university: "Western Mindanao State University (WMSU)",
        degree: "BS Computer Science",
        focus: "Web & System Development",
        location: "Zamboanga City, Philippines"
    },
    skills: [
        "HTML & CSS",
        "JavaScript",
        "PHP & MySQL",
        "Database Management",
        "Git & GitHub"
    ],
    projects: [
        {
            id: "proj-1",
            title: "RentEasy",
            desc: "A website that lets users browse and rent houses, dormitories, or apartments. Built using HTML, CSS, and JavaScript.",
            tools: "HTML, CSS, JavaScript, Netlify",
            link: "https://renteasywd.netlify.app/",
            btnText: "View Project"
        },
        {
            id: "proj-2",
            title: "DepEd Inventory System",
            desc: "An inventory system built for DepEd Zamboanga City Division during our internship to track office equipment and supplies.",
            tools: "PHP, MySQL, JavaScript, Git",
            link: "https://github.com/Axxer001/DepEd-ZC_Inventory-System",
            btnText: "View Source Code"
        },
        {
            id: "proj-3",
            title: "Captain Tams",
            desc: "A collaborative web project developed for Captain Tams to manage Project Developments.",
            tools: "PHP, Web App, GitHub",
            link: "https://github.com/jajames-22/Captain_tams",
            btnText: "View Source Code"
        },
        {
            id: "proj-4",
            title: "Travel Request Approval System",
            desc: "A web-based system that streamlines submitting, reviewing, and approving travel requests with expense tracking, status monitoring, and employee/admin role management.",
            tools: "PHP, MySQL, JavaScript, CSS",
            link: "https://github.com/jiren660/Travel-Request-Approval-System",
            btnText: "View Source Code"
        },
        {
            id: "proj-5",
            title: "School Announcement Portal",
            desc: "A school announcement and bulletin board portal with role-based access for admins, announcers, and students to publish, manage, and view campus updates.",
            tools: "PHP, MySQL, HTML, CSS, JavaScript",
            link: "https://github.com/jiren660/School-Announcement-Portal",
            btnText: "View Source Code"
        }
    ],
    contact: {
        intro: "Feel free to message or contact me through any of my accounts below:",
        facebookText: "facebook.com/jiren606",
        facebookUrl: "https://www.facebook.com/jiren606",
        email: "natividad.kim06@gmail.com"
    },
    footer: {
        text: "© 2025 Kim Natividad. All Rights Reserved."
    }
};

function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO));
}

function mergePortfolioData(parsed) {
    var base = cloneDefaults();
    if (!parsed || typeof parsed !== "object") {
        return base;
    }

    var projects;
    if (Array.isArray(parsed.projects)) {
        projects = parsed.projects.map(function(p, idx) {
            return Object.assign({
                id: "proj-" + (idx + 1),
                title: "",
                desc: "",
                tools: "",
                link: "",
                btnText: "View Project"
            }, p || {});
        });
    } else {
        projects = base.projects;
    }

    if (!parsed.defaultsVersion || parsed.defaultsVersion < base.defaultsVersion) {
        if (projects.length === 0) {
            projects = base.projects;
        } else {
            base.projects.forEach(function(defProj) {
                var exists = projects.some(function(p) {
                    return (p.link && p.link === defProj.link) ||
                        (p.title && p.title.toLowerCase() === defProj.title.toLowerCase());
                });
                if (!exists) {
                    projects.push(defProj);
                }
            });
        }
    }

    var aboutData = Object.assign({}, base.about, parsed.about || {});
    var oldAboutP1 = "Hi, I am Kim Natividad, a BSCS student from Zamboanga City. I enjoy coding websites and learning software development from front-end design to back-end logic.";
    if ((!parsed.defaultsVersion || parsed.defaultsVersion < base.defaultsVersion) && (!aboutData.p1 || aboutData.p1 === oldAboutP1)) {
        aboutData.p1 = base.about.p1;
    }

    return {
        defaultsVersion: base.defaultsVersion,
        theme: parsed.theme || base.theme,
        hero: Object.assign({}, base.hero, parsed.hero || {}),
        about: aboutData,
        profile: Object.assign({}, base.profile, parsed.profile || {}),
        skills: Array.isArray(parsed.skills) ? parsed.skills.slice() : base.skills,
        projects: projects,
        contact: Object.assign({}, base.contact, parsed.contact || {}),
        footer: Object.assign({}, base.footer, parsed.footer || {})
    };
}

function getPortfolioData() {
    try {
        var stored = localStorage.getItem("kim_portfolio_data");
        if (stored) {
            var parsed = JSON.parse(stored);
            var merged = mergePortfolioData(parsed);
            if (!parsed.defaultsVersion || parsed.defaultsVersion < DEFAULT_PORTFOLIO.defaultsVersion) {
                localStorage.setItem("kim_portfolio_data", JSON.stringify(merged));
            }
            return merged;
        }
    } catch (e) {
        console.error(e);
    }
    return cloneDefaults();
}

function isHttpProtocol() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
}

function savePortfolioData(data) {
    var normalized = mergePortfolioData(data);
    try {
        localStorage.setItem("kim_portfolio_data", JSON.stringify(normalized));
    } catch (e) {
        console.error(e);
        return false;
    }
    return true;
}

function savePortfolioDataWithSync(data) {
    var ok = savePortfolioData(data);
    if (!ok) {
        return Promise.resolve({ savedLocal: false, syncedServer: false });
    }

    if (!isHttpProtocol()) {
        return Promise.resolve({ savedLocal: true, syncedServer: false });
    }

    return fetch("api.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mergePortfolioData(data))
    }).then(function(res) {
        var contentType = res.headers.get("content-type") || "";
        if (!res.ok || contentType.indexOf("application/json") === -1) {
            return { savedLocal: true, syncedServer: false };
        }
        return res.json().then(function(json) {
            return { savedLocal: true, syncedServer: Boolean(json && json.success) };
        });
    }).catch(function() {
        return { savedLocal: true, syncedServer: false };
    });
}

function syncPortfolioFromServer() {
    if (!isHttpProtocol()) {
        return Promise.resolve(null);
    }

    return fetch("api.php", { method: "GET" })
        .then(function(res) {
            var contentType = res.headers.get("content-type") || "";
            if (!res.ok || contentType.indexOf("application/json") === -1) {
                return null;
            }
            return res.json();
        })
        .then(function(serverData) {
            if (!serverData || serverData.success === false) {
                return null;
            }
            var localStored = null;
            try {
                var raw = localStorage.getItem("kim_portfolio_data");
                if (raw) localStored = JSON.parse(raw);
            } catch (e) {
                localStored = null;
            }
            var merged = mergePortfolioData(localStored || serverData);
            if (!localStored) {
                savePortfolioData(merged);
            }
            return merged;
        })
        .catch(function() {
            return null;
        });
}

function resetPortfolioData() {
    try {
        localStorage.removeItem("kim_portfolio_data");
        return true;
    } catch (e) {
        console.error(e);
        return false;
    }
}

function applyTheme(themeName) {
    var validThemes = ["obsidian", "navy", "black", "crimson", "white"];
    var theme = validThemes.indexOf(themeName) !== -1 ? themeName : "obsidian";
    document.body.setAttribute("data-theme", theme);
}
