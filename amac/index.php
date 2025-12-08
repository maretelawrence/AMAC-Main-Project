<?php
include_once 'config.php';

include_once 'config.php';

// URL
$url = isset($_GET['url']) ? trim($_GET['url'], '/') : 'home';
$segments = explode('/', $url);

// All routes here
$routes = [
    '' => 'src/views/landing/landing.php',
    'home' => 'src/views/landing/landing.php',

    // dashboard
    'dash' => 'src/views/dashboard/dashboard.php',

    // admin pages routes
    // analytics
    "all_auctions_admin" => 'src/views/admin/auctions/all_auctions.php',
    "all_transactions_admin" => 'src/views/admin/transactions/all_transactions.php',
    "all_users_admin" => 'src/views/admin/users/all_users.php',
    // auctions
    "cancel_auction_a" => 'src/views/admin/auctions/cancel_auction.php',
    // orders
    "all_orders_admin" => 'src/views/admin/orders/all_orders.php',
    "approve_order_admin" => 'src/views/admin/orders/approve_order.php',
    "order_details_admin" => 'src/views/admin/orders/order_details.php',
    // products
    "all_products_admin" => 'src/views/admin/products/all_products.php',
    "approve_product_admin" => 'src/views/admin/products/approve_product.php',
    "product_details_admin" => 'src/views/admin/products/product_details.php',
    "warehouse_admin" => 'src/views/admin/products/warehouse.php',
    // transactions
    "transaction_details_admin" => 'src/views/admin/transactions/transaction_details.php',
    "confirm_transaction_admin" => 'src/views/admin/transactions/confirm_transaction.php',
    // users
    "user_details_admin" => 'src/views/admin/users/user_details.php',
    "add_user_admin" => 'src/views/admin/users/add_user.php',
    "update_user_admin" => 'src/views/admin/users/update_user.php',

    //auth pages routes
    'login' => 'src/views/auth/login.php',
    'register' => 'src/views/auth/register.php',
    "forgot_password" => 'src/views/auth/forgotPass.php',

    // buyer pages routes
    //auctions
    "all_my_bids_buyer" => 'src/views/buyer/auctions/all_my_bids.php',
    "auction_details_buyer" => 'src/views/buyer/auctions/auction_details.php',
    "place_bid_buyer" => 'src/views/buyer/auctions/place_bid.php',
    // cart
    "view_cart_buyer" => 'src/views/buyer/cart/view_cart.php',
    "add_to_cart_buyer" => 'src/views/buyer/cart/add_to_cart.php',
    "clear_cart_buyer" => 'src/views/buyer/cart/clear_cart.php',
    "item_details_buyer" => 'src/views/buyer/cart/item_details.php',
    // orders
    "all_my_orders_buyer" => 'src/views/buyer/orders/all_my_orders.php',
    "order_details_buyer" => 'src/views/buyer/orders/order_details.php',
    "cancel_order_buyer" => 'src/views/buyer/orders/cancel_order.php',
    "place_order_buyer" => 'src/views/buyer/orders/place_order.php',
    // products
    "all_products_buyer" => 'src/views/buyer/products/all_products.php',
    "product_details_buyer" => 'src/views/buyer/products/product_details.php',
    // support
    "all_notifications_buyer" => 'src/views/buyer/support/all_notifications.php',
    "raise_ticket_buyer" => 'src/views/buyer/support/raise_ticket.php',
    // wallet
    "all_transactions_buyer" => 'src/views/buyer/wallet/all_transactions.php',
    "subscriptions_buyer" => 'src/views/buyer/wallet/subscriptions.php',
    "transaction_details_buyer" => 'src/views/buyer/wallet/transaction_details.php',

    // seller pages routes
    // auctions
    "all_my_auctions_seller" => 'src/views/seller/auctions/all_my_auctions.php',
    "create_auction_seller" => 'src/views/seller/auctions/create_auction.php',
    "auction_details_seller" => 'src/views/seller/auctions/auction_details.php',
    "update_auction_seller" => 'src/views/seller/auctions/update_auction.php',
    // orders
    "all_order_requests_seller" => 'src/views/seller/orders/all_order_requests.php',
    "cancel_order_seller" => 'src/views/seller/orders/cancel_order.php',
    "order_details_seller" => 'src/views/seller/orders/order_details.php',
    "confirm_order_seller" => 'src/views/seller/orders/confirm_order.php',
    // products
    "all_my_products_seller" => 'src/views/seller/products/all_my_products.php',
    "add_product_seller" => 'src/views/seller/products/add_product.php',
    "product_details_seller" => 'src/views/seller/products/product_details.php',
    // support
    "all_notifications_seller" => 'src/views/seller/support/all_notifications.php',
    "raise_ticket_seller" => 'src/views/seller/support/raise_ticket.php',
    // wallet
    "all_transactions_seller" => 'src/views/seller/wallet/all_transactions.php',
    "subscriptions_seller" => 'src/views/seller/wallet/subscriptions.php',
    "transaction_details_seller" => 'src/views/seller/wallet/transaction_details.php',
];

// Determine page
$page = $routes[$segments[0]] ?? '404';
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
