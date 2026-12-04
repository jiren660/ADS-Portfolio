-- Portfolio Database Schema
-- ADS133 / Kim Natividad Portfolio

CREATE DATABASE IF NOT EXISTS `portfolio_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `portfolio_db`;

-- 1. Settings & General Info Table
CREATE TABLE IF NOT EXISTS `portfolio_settings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `theme` VARCHAR(50) DEFAULT 'obsidian',
    `hero_intro` VARCHAR(255) DEFAULT 'BS Computer Science',
    `hero_name` VARCHAR(255) DEFAULT 'Hello, I am Kim!',
    `hero_tagline` VARCHAR(255) DEFAULT 'Aspiring Web & System Developer',
    `hero_bio` TEXT,
    `btn_projects_text` VARCHAR(100) DEFAULT 'View Projects',
    `btn_contact_text` VARCHAR(100) DEFAULT 'Contact Me',
    `about_title` VARCHAR(255) DEFAULT 'About Me',
    `about_p1` TEXT,
    `about_p2` TEXT,
    `about_p3` TEXT,
    `contact_intro` TEXT,
    `contact_fb_text` VARCHAR(255) DEFAULT 'facebook.com/errrrorr404',
    `contact_fb_url` VARCHAR(255) DEFAULT 'https://www.facebook.com/errrrorr404',
    `contact_email` VARCHAR(255) DEFAULT 'natividad.kim06@gmail.com',
    `footer_text` VARCHAR(255) DEFAULT '© 2025 Kim Natividad. All Rights Reserved.',
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Skills Table
CREATE TABLE IF NOT EXISTS `portfolio_skills` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `skill_name` VARCHAR(100) NOT NULL,
    `sort_order` INT DEFAULT 0
);

-- 3. Projects Table
CREATE TABLE IF NOT EXISTS `portfolio_projects` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT,
    `tools` VARCHAR(255),
    `link` VARCHAR(255),
    `btn_text` VARCHAR(100) DEFAULT 'View Project',
    `sort_order` INT DEFAULT 0
);

-- Insert Default Initial Data
INSERT INTO `portfolio_settings` (
    `theme`, `hero_intro`, `hero_name`, `hero_tagline`, `hero_bio`,
    `btn_projects_text`, `btn_contact_text`, `about_title`, `about_p1`, `about_p2`, `about_p3`,
    `contact_intro`, `contact_fb_text`, `contact_fb_url`, `contact_email`, `footer_text`
) VALUES (
    'obsidian',
    'BS Computer Science',
    'Hello, I am Kim!',
    'Aspiring Web & System Developer',
    'Welcome to my portfolio website. I am a computer science student from Zamboanga City who enjoys building practical web applications and database-driven systems.',
    'View Projects',
    'Contact Me',
    'About Me',
    'Hi, I\'m Kim Natividad, a BS Computer Science student at Western Mindanao State University (WMSU) in Zamboanga City.',
    'I enjoy building websites and developing systems that solve real-world problems. I work with both front-end and back-end development, from designing user interfaces to managing databases and system functions.',
    'I\'m also interested in software development, information systems, and technology. I enjoy learning new tools, exploring creative ideas, and turning them into useful and practical solutions.',
    'Feel free to message or contact me through any of my accounts below:',
    'facebook.com/errrrorr404',
    'https://www.facebook.com/errrrorr404',
    'natividad.kim06@gmail.com',
    '© 2025 Kim Natividad. All Rights Reserved.'
);

INSERT INTO `portfolio_skills` (`skill_name`, `sort_order`) VALUES
('HTML & CSS', 1),
('JavaScript', 2),
('PHP & MySQL', 3),
('Database Management', 4),
('Git & GitHub', 5);

INSERT INTO `portfolio_projects` (`title`, `description`, `tools`, `link`, `btn_text`, `sort_order`) VALUES
('RentEasy', 'A website that lets users browse and rent houses, dormitories, or apartments. Built using HTML, CSS, and JavaScript.', 'HTML, CSS, JavaScript, Netlify', 'https://renteasywd.netlify.app/', 'View Project', 1),
('DepEd Inventory System', 'An inventory system built for DepEd Zamboanga City Division during our internship to track office equipment and supplies.', 'PHP, MySQL, JavaScript, Git', 'https://github.com/Axxer001/DepEd-ZC_Inventory-System', 'View Source Code', 2),
('Captain Tams', 'A collaborative web project developed for Captain Tams to manage Project Developments.', 'PHP, Web App, Vercel', 'https://captain-task-assignment-monitoring.vercel.app/', 'View Project', 3),
('Travel Request Approval System', 'A web-based system that streamlines submitting, reviewing, and approving travel requests with expense tracking, status monitoring, and employee/admin role management.', 'PHP, MySQL, JavaScript, Vercel', 'https://travel-request-approval-zeta.vercel.app/main/login.php', 'View Project', 4),
('School Announcement Portal', 'A school announcement and bulletin board portal with role-based access for admins, announcers, and students to publish, manage, and view campus updates.', 'PHP, MySQL, HTML, CSS, Vercel', 'https://school-announcement-portal-system.vercel.app/', 'View Project', 5);
