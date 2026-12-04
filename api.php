<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$host = 'localhost';
$port = '3306';
$user = 'root';
$pass = '';
$dbName = 'portfolio_db';

try {
    $pdo = new PDO("mysql:host={$host};port={$port};charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);

    $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$dbName}` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `{$dbName}`");

    $pdo->exec("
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
            `footer_text` VARCHAR(255) DEFAULT '© 2025 Kim Natividad. All Rights Reserved.'
        );

        CREATE TABLE IF NOT EXISTS `portfolio_skills` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `skill_name` VARCHAR(100) NOT NULL,
            `sort_order` INT DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS `portfolio_projects` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `title` VARCHAR(255) NOT NULL,
            `description` TEXT,
            `tools` VARCHAR(255),
            `link` VARCHAR(255),
            `btn_text` VARCHAR(100) DEFAULT 'View Project',
            `sort_order` INT DEFAULT 0
        );
    ");

    try {
        $pdo->exec("ALTER TABLE `portfolio_settings` ADD COLUMN `about_p3` TEXT AFTER `about_p2`");
    } catch (Exception $e) {
        // Column already exists
    }

    $stmtCheck = $pdo->query("SELECT COUNT(*) AS total FROM `portfolio_settings`");
    $rowCount = $stmtCheck->fetch()['total'];

    if ($rowCount == 0) {
        $pdo->exec("
            INSERT INTO `portfolio_settings` (
                `theme`, `hero_intro`, `hero_name`, `hero_tagline`, `hero_bio`,
                `btn_projects_text`, `btn_contact_text`, `about_title`, `about_p1`, `about_p2`, `about_p3`,
                `contact_intro`, `contact_fb_text`, `contact_fb_url`, `contact_email`, `footer_text`
            ) VALUES (
                'obsidian', 'BS Computer Science', 'Hello, I am Kim!', 'Aspiring Web & System Developer',
                'Welcome to my portfolio website. I am a computer science student from Zamboanga City who enjoys building practical web applications and database-driven systems.',
                'View Projects', 'Contact Me', 'About Me',
                'Hi, I\'m Kim Natividad, a BS Computer Science student at Western Mindanao State University (WMSU) in Zamboanga City.',
                'I enjoy building websites and developing systems that solve real-world problems. I work with both front-end and back-end development, from designing user interfaces to managing databases and system functions.',
                'I\'m also interested in software development, information systems, and technology. I enjoy learning new tools, exploring creative ideas, and turning them into useful and practical solutions.',
                'Feel free to message or contact me through any of my accounts below:',
                'facebook.com/errrrorr404', 'https://www.facebook.com/errrrorr404', 'natividad.kim06@gmail.com', '© 2025 Kim Natividad. All Rights Reserved.'
            );
            INSERT INTO `portfolio_skills` (`skill_name`, `sort_order`) VALUES
            ('HTML & CSS', 1), ('JavaScript', 2), ('PHP & MySQL', 3), ('Database Management', 4), ('Git & GitHub', 5);
            INSERT INTO `portfolio_projects` (`title`, `description`, `tools`, `link`, `btn_text`, `sort_order`) VALUES
            ('RentEasy', 'A website that lets users browse and rent houses, dormitories, or apartments. Built using HTML, CSS, and JavaScript.', 'HTML, CSS, JavaScript, Netlify', 'https://renteasywd.netlify.app/', 'View Project', 1),
            ('DepEd Inventory System', 'An inventory system built for DepEd Zamboanga City Division during our internship to track office equipment and supplies.', 'PHP, MySQL, JavaScript, Git', 'https://github.com/Axxer001/DepEd-ZC_Inventory-System', 'View Source Code', 2),
            ('Captain Tams', 'A collaborative web project developed for Captain Tams to manage Project Developments.', 'PHP, Web App, Vercel', 'https://captain-task-assignment-monitoring.vercel.app/', 'View Project', 3),
            ('Travel Request Approval System', 'A web-based system that streamlines submitting, reviewing, and approving travel requests with expense tracking, status monitoring, and employee/admin role management.', 'PHP, MySQL, JavaScript, Vercel', 'https://travel-request-approval-zeta.vercel.app/main/login.php', 'View Project', 4),
            ('School Announcement Portal', 'A school announcement and bulletin board portal with role-based access for admins, announcers, and students to publish, manage, and view campus updates.', 'PHP, MySQL, HTML, CSS, Vercel', 'https://school-announcement-portal-system.vercel.app/', 'View Project', 5);
        ");
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $raw = file_get_contents('php://input');
        $data = json_decode($raw, true);

        if (!$data) {
            echo json_encode(['success' => false, 'message' => 'Invalid JSON input']);
            exit;
        }

        $stmtUp = $pdo->prepare("
            UPDATE `portfolio_settings` SET
                `theme` = :theme,
                `hero_intro` = :hero_intro,
                `hero_name` = :hero_name,
                `hero_tagline` = :hero_tagline,
                `hero_bio` = :hero_bio,
                `btn_projects_text` = :btn_projects_text,
                `btn_contact_text` = :btn_contact_text,
                `about_title` = :about_title,
                `about_p1` = :about_p1,
                `about_p2` = :about_p2,
                `about_p3` = :about_p3,
                `contact_intro` = :contact_intro,
                `contact_fb_text` = :contact_fb_text,
                `contact_fb_url` = :contact_fb_url,
                `contact_email` = :contact_email,
                `footer_text` = :footer_text
            WHERE id = 1
        ");

        $stmtUp->execute([
            ':theme' => $data['theme'] ?? 'obsidian',
            ':hero_intro' => $data['hero']['introLabel'] ?? '',
            ':hero_name' => $data['hero']['name'] ?? '',
            ':hero_tagline' => $data['hero']['tagline'] ?? '',
            ':hero_bio' => $data['hero']['bio'] ?? '',
            ':btn_projects_text' => $data['hero']['btnProjectsText'] ?? '',
            ':btn_contact_text' => $data['hero']['btnContactText'] ?? '',
            ':about_title' => $data['about']['title'] ?? '',
            ':about_p1' => $data['about']['p1'] ?? '',
            ':about_p2' => $data['about']['p2'] ?? '',
            ':about_p3' => $data['about']['p3'] ?? '',
            ':contact_intro' => $data['contact']['intro'] ?? '',
            ':contact_fb_text' => $data['contact']['facebookText'] ?? '',
            ':contact_fb_url' => $data['contact']['facebookUrl'] ?? '',
            ':contact_email' => $data['contact']['email'] ?? '',
            ':footer_text' => $data['footer']['text'] ?? ''
        ]);

        if (isset($data['skills']) && is_array($data['skills'])) {
            $pdo->exec("DELETE FROM `portfolio_skills`");
            $stmtSkill = $pdo->prepare("INSERT INTO `portfolio_skills` (`skill_name`, `sort_order`) VALUES (:name, :order)");
            foreach ($data['skills'] as $order => $skillName) {
                $stmtSkill->execute([':name' => $skillName, ':order' => $order + 1]);
            }
        }

        if (isset($data['projects']) && is_array($data['projects'])) {
            $pdo->exec("DELETE FROM `portfolio_projects`");
            $stmtProj = $pdo->prepare("INSERT INTO `portfolio_projects` (`title`, `description`, `tools`, `link`, `btn_text`, `sort_order`) VALUES (:title, :desc, :tools, :link, :btn_text, :order)");
            foreach ($data['projects'] as $order => $p) {
                $stmtProj->execute([
                    ':title' => $p['title'] ?? '',
                    ':desc' => $p['desc'] ?? '',
                    ':tools' => $p['tools'] ?? '',
                    ':link' => $p['link'] ?? '',
                    ':btn_text' => $p['btnText'] ?? 'View Project',
                    ':order' => $order + 1
                ]);
            }
        }

        echo json_encode(['success' => true, 'message' => 'Portfolio updated successfully in database']);
        exit;
    }

    $settings = $pdo->query("SELECT * FROM `portfolio_settings` WHERE id = 1")->fetch();
    $skills = $pdo->query("SELECT `skill_name` FROM `portfolio_skills` ORDER BY `sort_order` ASC")->fetchAll(PDO::FETCH_COLUMN);
    $projects = $pdo->query("SELECT `id`, `title`, `description` AS `desc`, `tools`, `link`, `btn_text` AS `btnText` FROM `portfolio_projects` ORDER BY `sort_order` ASC")->fetchAll();

    $response = [
        'theme' => $settings['theme'],
        'hero' => [
            'introLabel' => $settings['hero_intro'],
            'name' => $settings['hero_name'],
            'tagline' => $settings['hero_tagline'],
            'bio' => $settings['hero_bio'],
            'btnProjectsText' => $settings['btn_projects_text'],
            'btnContactText' => $settings['btn_contact_text']
        ],
        'about' => [
            'title' => $settings['about_title'],
            'p1' => $settings['about_p1'],
            'p2' => $settings['about_p2'],
            'p3' => $settings['about_p3'] ?? ''
        ],
        'skills' => $skills,
        'projects' => $projects,
        'contact' => [
            'intro' => $settings['contact_intro'],
            'facebookText' => $settings['contact_fb_text'],
            'facebookUrl' => $settings['contact_fb_url'],
            'email' => $settings['contact_email']
        ],
        'footer' => [
            'text' => $settings['footer_text']
        ]
    ];

    echo json_encode($response);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
