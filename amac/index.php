<?php
include_once 'config.php';


// CORS for React dev at 5173
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-Requested-With');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// URL
$url = isset($_GET['url']) ? trim($_GET['url'], '/') : 'home';
$segments = explode('/', $url);

// All routes here
$routes = [
    '' => 'src/views/landing/landing.php',
    'home' => 'src/views/landing/landing.php',
    'profile'=>'src/views/common/profile.php',

    // dashboard
    'dash' => 'src/views/dashboard/dashboard.php',
    'admin_users'=>'src/views/admin/users/admin_users.php',
    'seller_users'=>'src/views/admin/users/seller_user.php',
    'buyer_users'=>'src/views/admin/users/buyer_user.php',
    'warehouse_users'=>'src/views/admin/users/warehouse_users.php',

    // admin
    "all_auctions_admin" => 'src/views/admin/analytics/all_auctions.php',
    "all_transactions_admin" => 'src/views/admin/transactions/all_transactions.php',
    "all_users_admin" => 'src/views/admin/users/all_users.php',
    "cancel_auction_a" => 'src/views/admin/auctions/cancel_auction.php',
    "all_orders_admin" => 'src/views/admin/orders/all_orders.php',
    "approve_order_admin" => 'src/views/admin/orders/approve_order.php',
    "order_details_admin" => 'src/views/admin/orders/order_details.php',
    "all_products_admin" => 'src/views/admin/products/all_products.php',
    "product_listings" => 'src/views/admin/products/approve_product.php',
    "product_details_admin" => 'src/views/admin/products/product_details.php',
    "warehouse_admin" => 'src/views/admin/products/warehouse.php',
    "transaction_details_admin" => 'src/views/admin/transactions/transaction_details.php',
    "confirm_transaction_admin" => 'src/views/admin/transactions/confirm_transaction.php',
    "user_details_admin" => 'src/views/admin/users/user_details.php',
    "add_user_admin" => 'src/views/admin/users/add_user.php',
    "update_user_admin" => 'src/views/admin/users/update_user.php',

    // auth
    'login' => 'src/views/auth/login.php',
    'register' => 'src/views/auth/register.php',
    'forgot_password' => 'src/views/auth/forgotPass.php',
    "logout" => 'src/api/shared/logout.php',

    // buyer
    "all_my_bids_buyer" => 'src/views/buyer/auctions/all_my_bids.php',
    "auction_details_buyer" => 'src/views/buyer/auctions/auction_details.php',
    "place_bid_buyer" => 'src/views/buyer/auctions/place_bid.php',
    "view_cart_buyer" => 'src/views/buyer/cart/view_cart.php',
    "add_to_cart_buyer" => 'src/views/buyer/cart/add_to_cart.php',
    "clear_cart_buyer" => 'src/views/buyer/cart/clear_cart.php',
    "item_details_buyer" => 'src/views/buyer/cart/item_details.php',
    "all_my_orders_buyer" => 'src/views/buyer/orders/all_my_orders.php',
    "order_details_buyer" => 'src/views/buyer/orders/order_details.php',
    "cancel_order_buyer" => 'src/views/buyer/orders/cancel_order.php',
    "place_order_buyer" => 'src/views/buyer/orders/place_order.php',
    "all_products_buyer" => 'src/views/buyer/products/all_products.php',
    "product_details_buyer" => 'src/views/buyer/products/product_details.php',
    "all_notifications_buyer" => 'src/views/buyer/support/all_notifications.php',
    "raise_ticket_buyer" => 'src/views/buyer/support/raise_ticket.php',
    "all_transactions_buyer" => 'src/views/buyer/wallet/all_transactions.php',
    "subscriptions_buyer" => 'src/views/buyer/wallet/subscriptions.php',
    "transaction_details_buyer" => 'src/views/buyer/wallet/transaction_details.php',

    // seller
    "all_my_auctions_seller" => 'src/views/seller/auctions/all_my_auctions.php',
    "create_auction_seller" => 'src/views/seller/auctions/create_auction.php',
    "auction_details_seller" => 'src/views/seller/auctions/auction_details.php',
    "update_auction_seller" => 'src/views/seller/auctions/update_auction.php',
    "all_order_requests_seller" => 'src/views/seller/orders/all_order_requests.php',
    "cancel_order_seller" => 'src/views/seller/orders/cancel_order.php',
    "order_details_seller" => 'src/views/seller/orders/order_details.php',
    "confirm_order_seller" => 'src/views/seller/orders/confirm_order.php',
    "all_my_products_seller" => 'src/views/seller/products/all_my_products.php',
    "add_product_seller" => 'src/views/seller/products/add_product.php',
    "product_details_seller" => 'src/views/seller/products/product_details.php',
    "all_notifications_seller" => 'src/views/seller/support/all_notifications.php',
    "raise_ticket_seller" => 'src/views/seller/support/raise_ticket.php',
    "all_transactions_seller" => 'src/views/seller/wallet/all_transactions.php',
    "subscriptions_seller" => 'src/views/seller/wallet/subscriptions.php',
    "transaction_details_seller" => 'src/views/seller/wallet/transaction_details.php',


    // api links
    'api_login' => 'src/api/shared/login.php',
];

// Determine page
$page = $routes[$segments[0]] ?? '404';

// Auth pages (do NOT show sidebar/header/footer)
$authPages = ['login', 'register', 'forgot_password', 'home', 'api_login', 'logout'];
$isAuthPage = in_array($segments[0], $authPages);

// Include layout only if NOT auth page
if (!$isAuthPage) {
    include 'src/views/partials/common/header.php';
    include 'src/views/partials/common/sidenav.php';
    include 'src/views/partials/common/main_header.php';
}

// Page content
if ($page === '404') {
    echo "404 - Page not found";
} else {
    include $page;
}

// Include footer only if NOT auth page
if (!$isAuthPage) {
    include 'src/views/partials/common/footer.php';
}
