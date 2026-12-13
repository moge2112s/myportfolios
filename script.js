
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #080e1b;
    color: white;
}

:root {
    --blue: #00aaff;
    --dark: #080e1b;
    --card: #111c30;
}

header {
    background: #0b1425;
    position: sticky;
    top: 0;
    z-index: 1000;
    border-bottom: 1px solid #20334f;
}

.navbar {
    max-width: 1200px;
    margin: auto;
    padding: 20px 5%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    color: white;
    text-decoration: none;
    font-size: 28px;
    font-weight: bold;
}

.logo span,
.heading span {
    color: var(--blue);
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 25px;
}

.nav-links a {
    color: white;
    text-decoration: none;
    transition: .3s;
}

.nav-links a:hover {
    color: var(--blue);
}

.menu-btn {
    display: none;
    background: none;
    color: white;
    border: none;
    font-size: 28px;
    cursor: pointer;
}

/* HOME */
.home {
    max-width: 1200px;
    min-height: 90vh;
    margin: auto;
    padding: 60px 5%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
}

.home-content {
    flex: 1;
}

.home-content h3 {
    color: var(--blue);
    font-size: 20px;
    margin-bottom: 15px;
}

.home-content h1 {
    font-size: clamp(35px, 5vw, 55px);
    margin-bottom: 15px;
}

.home-content h1 span {
    color: var(--blue);
}

.home-content h2 {
    font-size: 25px;
    color: #b5c5dc;
    margin-bottom: 20px;
}

.home-content p {
    color: #b9c5d6;
    line-height: 1.8;
    max-width: 600px;
}

.buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-top: 30px;
}

.btn {
    display: inline-block;
    padding: 13px 25px;
    background: var(--blue);
    color: #080e1b;
    text-decoration: none;
    border-radius: 6px;
    font-weight: bold;
    transition: .3s;
}

.btn:hover {
    transform: translateY(-5px);
    box-shadow: 0 0 20px #00aaff66;
}

.btn.outline {
    background: transparent;
    color: white;
    border: 2px solid var(--blue);
}

.home-image img {
    width: 300px;
    height: 300px;
    object-fit: cover;
    border-radius: 50%;
    border: 5px solid var(--blue);
    box-shadow: 0 0 30px #00aaff55;
}

/* GENERAL SECTIONS */
.section {
    max-width: 1200px;
    margin: auto;
    padding: 85px 5%;
}

.heading {
    text-align: center;
    font-size: 38px;
    margin-bottom: 40px;
}

.about-box {
    max-width: 850px;
    margin: auto;
    padding: 35px;
    background: var(--card);
    border-left: 4px solid var(--blue);
    border-radius: 10px;
}

.about-box p {
    line-height: 2;
    color: #c4d0df;
}

/* SKILLS */
.skills-container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.skill-card {
    background: var(--card);
    border: 1px solid #20334f;
    padding: 25px;
    text-align: center;
    border-radius: 10px;
    transition: .3s;
}

.skill-card h3 {
    color: var(--blue);
    margin-bottom: 12px;
}

.skill-card p {
    color: #b9c5d6;
    line-height: 1.6;
}

.skill-card:hover {
    transform: translateY(-8px);
    border-color: var(--blue);
}

/* EDUCATION */
.education-box {
    max-width: 650px;
    margin: auto;
    background: var(--card);
    padding: 35px;
    border-left: 4px solid var(--blue);
    border-radius: 10px;
}

.education-box h3 {
    color: var(--blue);
    font-size: 25px;
}

.education-box h4 {
    margin: 12px 0;
    font-size: 20px;
}

.education-box p {
    color: #b9c5d6;
    line-height: 1.7;
}

/* PROJECTS */
.projects-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.project-card {
    background: var(--card);
    padding: 28px;
    border: 1px solid #20334f;
    border-radius: 10px;
    transition: .3s;
}

.project-card h3 {
    color: var(--blue);
    margin-bottom: 15px;
}

.project-card p {
    color: #b9c5d6;
    line-height: 1.7;
    margin-bottom: 20px;
}

.project-card span {
    color: #6bd4ff;
    font-size: 13px;
}

.project-card:hover {
    transform: translateY(-8px);
    border-color: var(--blue);
}

/* CONTACT */
.contact-text {
    text-align: center;
    color: #b9c5d6;
    margin-bottom: 30px;
}

.contact-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.contact-card {
    background: var(--card);
    padding: 25px;
    text-align: center;
    color: white;
    text-decoration: none;
    border: 1px solid #20334f;
    border-radius: 10px;
    transition: .3s;
    overflow-wrap: anywhere;
}

.contact-card h3 {
    color: var(--blue);
    margin-bottom: 10px;
}

.contact-card:hover {
    transform: translateY(-5px);
    border-color: var(--blue);
}

/* FOOTER */
footer {
    background: #0b1425;
    text-align: center;
    padding: 25px;
    color: #b9c5d6;
    border-top: 1px solid #20334f;
}

/* RESPONSIVE DESIGN */
@media (max-width: 900px) {
    .skills-container {
        grid-template-columns: repeat(2, 1fr);
    }

    .projects-container {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 700px) {
    .menu-btn {
        display: block;
    }

    .nav-links {
        display: none;
        position: absolute;
        top: 70px;
        left: 0;
        width: 100%;
        background: #0b1425;
        flex-direction: column;
        text-align: center;
        padding: 25px;
    }

    .nav-links.active {
        display: flex;
    }

    .home {
        flex-direction: column-reverse;
        text-align: center;
    }

    .home-image img {
        width: 220px;
        height: 220px;
    }

    .buttons {
        justify-content: center;
    }

    .projects-container,
    .contact-container {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 420px) {
    .skills-container {
        grid-template-columns: 1fr;
    }

    .heading {
        font-size: 30px;
    }

    .home-content h1 {
        font-size: 32px;
    }
}
