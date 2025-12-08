<?php
include_once 'config.php';

$url = isset($_GET['url']) ? trim($_GET['url'], '/') : 'home';
$segments = explode('/', $url);

// Determine page
switch ($segments[0]) {
    case '':
    case 'home':
        $page = 'src/views/landing/landing.php';
        break;

    case 'dash':
        $page = 'src/views/dashboard/dashboard.php';
        break;

    case 'sample_dash':
        $page = 'src/views/dashboard/sample_dash.php';
        break;
    // buyer links

    case 'my_bids':
        $page = 'src/views/buyer/auction/all_my_bids.php';
        break;

    default:
        $page = '404';
}

// ALWAYS include header
include 'src/views/partials/common/header.php';

// ALWAYS include header
include 'src/views/partials/common/sidenav.php';

// ALWAYS include header
include 'src/views/partials/common/main_header.php';

// Include page content
if ($page === '404') {
    echo "404 - Page not found";
} else {
    include $page;
}

// ALWAYS include footer
include 'src/views/partials/common/footer.php';
