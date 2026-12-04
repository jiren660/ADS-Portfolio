var DEFAULT_PORTFOLIO = {
    defaultsVersion: 6,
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
        p1: "Hi, I'm Kim Natividad, a BS Computer Science student at Western Mindanao State University (WMSU) in Zamboanga City.",
        p2: "I enjoy building websites and developing systems that solve real-world problems. I work with both front-end and back-end development, from designing user interfaces to managing databases and system functions.",
        p3: "I'm also interested in software development, information systems, and technology. I enjoy learning new tools, exploring creative ideas, and turning them into useful and practical solutions."
    },
    profile: {
        fullName: "Kim Natividad",
        university: "Western Mindanao State University (WMSU)",
        degree: "BS Computer Science",
        focus: "Web & System Development",
        location: "Zamboanga City, Philippines"
    },
    skillGroups: [
        {
            category: "Programming & Web Development",
            items: [
                "HTML & CSS",
                "JavaScript",
                "PHP",
                "Responsive Web Design",
                "Front-End & Back-End Development"
            ]
        },
        {
            category: "Database & Tools",
            items: [
                "MySQL",
                "Database Management",
                "XAMPP",
                "Git & GitHub",
                "Visual Studio Code"
            ]
        },
        {
            category: "Other Technical Skills",
            items: [
                "System Analysis & Design",
                "CRUD Operations",
                "API Integration & Fetch API",
                "GIS-Based System Development",
                "UI/UX Design",
                "Problem-Solving & Debugging"
            ]
        }
    ],
    skills: [
        "HTML & CSS",
        "JavaScript",
        "PHP",
        "Responsive Web Design",
        "Front-End & Back-End Development",
        "MySQL",
        "Database Management",
        "XAMPP",
        "Git & GitHub",
        "Visual Studio Code",
        "System Analysis & Design",
        "CRUD Operations",
        "API Integration & Fetch API",
        "GIS-Based System Development",
        "UI/UX Design",
        "Problem-Solving & Debugging"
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
            tools: "PHP, Web App, Vercel",
            link: "https://captain-task-assignment-monitoring.vercel.app/",
            btnText: "View Project"
        },
        {
            id: "proj-4",
            title: "Travel Request Approval System",
            desc: "A web-based system that streamlines submitting, reviewing, and approving travel requests with expense tracking, status monitoring, and employee/admin role management.",
            tools: "PHP, MySQL, JavaScript, Vercel",
            link: "https://travel-request-approval-zeta.vercel.app/main/login.php",
            btnText: "View Project"
        },
        {
            id: "proj-5",
            title: "School Announcement Portal",
            desc: "A school announcement and bulletin board portal with role-based access for admins, announcers, and students to publish, manage, and view campus updates.",
            tools: "PHP, MySQL, HTML, CSS, Vercel",
            link: "https://school-announcement-portal-system.vercel.app/",
            btnText: "View Project"
        }
    ],
    contact: {
        intro: "Feel free to message or contact me through any of my accounts below:",
        facebookText: "facebook.com/errrrorr404",
        facebookUrl: "https://www.facebook.com/errrrorr404",
        email: "natividad.kim06@gmail.com"
    },
    footer: {
        text: "© 2025 Kim Natividad. All Rights Reserved."
    }
};

function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO));
}

function flattenSkillGroups(groups) {
    var flat = [];
    (groups || []).forEach(function(group) {
        if (group && Array.isArray(group.items)) {
            group.items.forEach(function(item) {
                if (item) flat.push(item);
            });
        }
    });
    return flat;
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

    if (!parsed.defaultsVersion || parsed.defaultsVersion < 2) {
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

    if (!parsed.defaultsVersion || parsed.defaultsVersion < 6) {
        var vercelUpdates = {
            "captain tams": {
                oldLink: "https://github.com/jajames-22/Captain_tams",
                newLink: "https://captain-task-assignment-monitoring.vercel.app/",
                oldTools: "PHP, Web App, GitHub",
                newTools: "PHP, Web App, Vercel"
            },
            "travel request approval system": {
                oldLink: "https://github.com/jiren660/Travel-Request-Approval-System",
                newLink: "https://travel-request-approval-zeta.vercel.app/main/login.php",
                oldTools: "PHP, MySQL, JavaScript, CSS",
                newTools: "PHP, MySQL, JavaScript, Vercel"
            },
            "school announcement portal": {
                oldLink: "https://github.com/jiren660/School-Announcement-Portal",
                newLink: "https://school-announcement-portal-system.vercel.app/",
                oldTools: "PHP, MySQL, HTML, CSS, JavaScript",
                newTools: "PHP, MySQL, HTML, CSS, Vercel"
            }
        };
        projects = projects.map(function(p) {
            var key = (p.title || "").toLowerCase();
            var upd = vercelUpdates[key];
            if (upd && (!p.link || p.link === upd.oldLink || p.link === upd.newLink)) {
                p.link = upd.newLink;
                p.btnText = "View Project";
                if (!p.tools || p.tools === upd.oldTools) {
                    p.tools = upd.newTools;
                }
            }
            return p;
        });
    }

    var aboutData = Object.assign({}, base.about, parsed.about || {});
    var oldAboutP1A = "Hi, I am Kim Natividad, a BSCS student from Zamboanga City. I enjoy coding websites and learning software development from front-end design to back-end logic.";
    var oldAboutP1B = "Hi, I am Kim Natividad, a BS Computer Science student at Western Mindanao State University (WMSU) in Zamboanga City. I enjoy coding websites and learning software development from front-end design to back-end logic.";
    var oldAboutP2 = "My main focus is on web development and information systems. I enjoy creating practical solutions that help organize data, streamline workflows, and solve real-world problems.";

    if (!parsed.defaultsVersion || parsed.defaultsVersion < 4) {
        if (!aboutData.p1 || aboutData.p1 === oldAboutP1A || aboutData.p1 === oldAboutP1B) {
            aboutData.p1 = base.about.p1;
        }
        if (!aboutData.p2 || aboutData.p2 === oldAboutP2) {
            aboutData.p2 = base.about.p2;
        }
        if (!aboutData.p3) {
            aboutData.p3 = base.about.p3;
        }
    }

    var skillGroups;
    if (Array.isArray(parsed.skillGroups) && parsed.skillGroups.length > 0 && parsed.defaultsVersion >= 4) {
        skillGroups = parsed.skillGroups.map(function(g) {
            return {
                category: (g && g.category) ? g.category : "Skills",
                items: (g && Array.isArray(g.items)) ? g.items.slice() : []
            };
        });
    } else {
        skillGroups = base.skillGroups;
    }

    var flatSkills = flattenSkillGroups(skillGroups);

    var contactData = Object.assign({}, base.contact, parsed.contact || {});
    if (!parsed.defaultsVersion || parsed.defaultsVersion < 5) {
        if (!contactData.facebookText || contactData.facebookText === "facebook.com/jiren606") {
            contactData.facebookText = base.contact.facebookText;
        }
        if (!contactData.facebookUrl || contactData.facebookUrl === "https://www.facebook.com/jiren606") {
            contactData.facebookUrl = base.contact.facebookUrl;
        }
    }

    return {
        defaultsVersion: base.defaultsVersion,
        theme: parsed.theme || base.theme,
        hero: Object.assign({}, base.hero, parsed.hero || {}),
        about: aboutData,
        profile: Object.assign({}, base.profile, parsed.profile || {}),
        skillGroups: skillGroups,
        skills: flatSkills,
        projects: projects,
        contact: contactData,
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
