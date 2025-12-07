<?php
// Include config once
include_once 'config.php';

// Determine which page to include
$url = isset($_GET['url']) ? trim($_GET['url'], '/') : 'home';
$segments = explode('/', $url);

switch ($segments[0]) {
    case '':
    case 'home':
        include 'src/views/landing/landing.php';
        break;

    case 'dash':
        include 'src/views/dashboard/dashboard.php';
        break;

    case 'sample_dash':
        include 'src/views/dashboard/sample_dash.php';
        break;

    default:
        echo "404 - Page not found";
}
