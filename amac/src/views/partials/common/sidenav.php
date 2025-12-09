<?php
$role = $_SESSION['role']; // admin, seller, buyer, warehouse
?>

<!-- Sidebar -->
<div class="sidebar" data-background-color="dark">
    <div class="sidebar-logo">
        <div class="logo-header" data-background-color="dark">
            <a href="index.html" class="logo text-white d-flex align-items-center gap-2 fw-bold">
                <img src="<?= $base_url ?>/public/images/landing/logo.png" alt="navbar brand" height="40" width="40"
                    style="border-radius: 50%; object-fit: cover;" /> AMAC
            </a>
            <div class="nav-toggle">
                <button class="btn btn-toggle toggle-sidebar"><i class="gg-menu-right"></i></button>
                <button class="btn btn-toggle sidenav-toggler"><i class="gg-menu-left"></i></button>
            </div>
            <button class="topbar-toggler more"><i class="gg-more-vertical-alt"></i></button>
        </div>
    </div>

    <div class="sidebar-wrapper scrollbar scrollbar-inner">
        <div class="sidebar-content">
            <ul class="nav nav-secondary">

                <!-- Dashboard -->
                <li class="nav-item active">
                    <a data-bs-toggle="collapse" href="#dashboard" class="collapsed" aria-expanded="false">
                        <i class="fas fa-home"></i>
                        <p>Dashboard</p>
                    </a>
                </li>

                <li class="nav-section">
                    <span class="sidebar-mini-icon"><i class="fa fa-ellipsis-h"></i></span>
                    <h4 class="text-section">Components</h4>
                </li>

                <!-- Users: Only admin sees -->
                <?php if ($role === 'admin'): ?>
                    <li class="nav-item">
                        <a data-bs-toggle="collapse" href="#base"><i class="fas fa-layer-group"></i>
                            <p>Users</p><span class="caret"></span>
                        </a>
                        <div class="collapse" id="base">
                            <ul class="nav nav-collapse">
                                <li><a href="<?= $base_url ?>?url=admin_users"><span class="sub-item">admin users</span></a></li>
                                <li><a href="<?= $base_url ?>?url=seller_users""><span class="sub-item">seller users</span></a></li>
                                <li><a href="<?= $base_url ?>?url=buyer_users""><span class="sub-item">buyer users</span></a></li>
                                <li><a href="<?= $base_url ?>?url=warehouse_users""><span class="sub-item">warehouse users</span></a></li>
                            </ul>
                        </div>
                    </li>
                <?php endif; ?>

                <!-- Auctions -->
                <?php if ($role !== 'warehouse'): ?>
                    <li class="nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarLayouts"><i class="fas fa-th-list"></i>
                            <p>Auctions</p><span class="caret"></span>
                        </a>
                        <div class="collapse" id="sidebarLayouts">
                            <ul class="nav nav-collapse">
                                <?php if ($role === 'admin' || $role === 'buyer'): ?>
                                    <li><a href="<?= $base_url ?>?url=all_auctions_admin"><span class="sub-item">all auctions</span></a></li>
                                <?php elseif ($role === 'seller'): ?>
                                    <li><a href="sidebar-style-2.html"><span class="sub-item">my auctions</span></a></li>
                                <?php endif; ?>
                            </ul>
                        </div>
                    </li>
                <?php endif; ?>

                <!-- Products -->
                <li class="nav-item">
                    <a data-bs-toggle="collapse" href="#forms"><i class="fas fa-pen-square"></i>
                        <p>Products</p><span class="caret"></span>
                    </a>
                    <div class="collapse" id="forms">
                        <ul class="nav nav-collapse">
                            <?php if ($role === 'admin'): ?>
                                <li><a href="forms/forms.html"><span class="sub-item">All Products</span></a></li>
                                <li><a href="forms/forms.html"><span class="sub-item">Product Listings</span></a></li>
                                <li><a href="forms/forms.html"><span class="sub-item">Warehouse</span></a></li>
                            <?php elseif ($role === 'seller'): ?>
                                <li><a href="forms/forms.html"><span class="sub-item">My Products</span></a></li>
                                <li><a href="forms/forms.html"><span class="sub-item">Add Listing</span></a></li>
                            <?php elseif ($role === 'warehouse'): ?>
                                <li><a href="warehouse/received_products.php"><span class="sub-item">Received
                                            Products</span></a></li>
                                <li><a href="warehouse/stock_management.php"><span class="sub-item">Stock
                                            Management</span></a></li>
                                <li><a href="warehouse/dispatch_products.php"><span class="sub-item">Dispatch
                                            Products</span></a></li>
                            <?php elseif ($role === 'buyer'): ?>
                                <li><a href="forms/forms.html"><span class="sub-item">All Products</span></a></li>
                            <?php endif; ?>
                        </ul>
                    </div>
                </li>


                <!-- Transactions: hide for warehouse -->
                <?php if ($role !== 'warehouse'): ?>
                    <li class="nav-item">
                        <a data-bs-toggle="collapse" href="#tables"><i class="fas fa-table"></i>
                            <p>Transactions</p><span class="caret"></span>
                        </a>
                        <div class="collapse" id="tables">
                            <ul class="nav nav-collapse">
                                <?php if ($role === 'admin'): ?>
                                    <li><a href="tables/tables.html"><span class="sub-item">All Transactions</span></a></li>
                                <?php else: ?>
                                    <li><a href="tables/tables.html"><span class="sub-item">My Transactions</span></a></li>
                                <?php endif; ?>
                            </ul>
                        </div>
                    </li>
                <?php endif; ?>

                <!-- Orders: hide for warehouse -->
                <?php if ($role !== 'warehouse'): ?>
                    <li class="nav-item">
                        <a data-bs-toggle="collapse" href="#maps"><i class="fas fa-map-marker-alt"></i>
                            <p>Orders</p><span class="caret"></span>
                        </a>
                        <div class="collapse" id="maps">
                            <ul class="nav nav-collapse">
                                <?php if ($role === 'admin'): ?>
                                    <li><a href="maps/googlemaps.html"><span class="sub-item">all orders</span></a></li>
                                <?php elseif ($role === 'seller'): ?>
                                    <li><a href="maps/googlemaps.html"><span class="sub-item">order requests</span></a></li>
                                <?php elseif ($role === 'buyer'): ?>
                                    <li><a href="maps/googlemaps.html"><span class="sub-item">my orders</span></a></li>
                                <?php endif; ?>
                            </ul>
                        </div>
                    </li>
                <?php endif; ?>

                <!-- Profile: everyone sees -->
                <li class="nav-item">
                    <a data-bs-toggle="collapse" href="#charts"><i class="far fa-chart-bar"></i>
                        <p>Profile</p><span class="caret"></span>
                    </a>
                    <div class="collapse" id="charts">
                        <ul class="nav nav-collapse">
                            <li><a href="<?= $base_url ?>?url=profile"><span class="sub-item">my profile</span></a></li>
                        </ul>
                    </div>
                </li>

                <!-- Bank Details: hide for warehouse -->
                <?php if ($role !== 'warehouse'): ?>
                    <li class="nav-item">
                        <a href="widgets.html"><i class="fas fa-desktop"></i>
                            <p>Bank Details</p><span class="badge badge-success">4</span>
                        </a>
                    </li>
                <?php endif; ?>

                <!-- Notifications: everyone sees -->
                <li class="nav-item">
                    <a href="../../documentation/index.html"><i class="fas fa-file"></i>
                        <p>Notifications</p><span class="badge badge-secondary">1</span>
                    </a>
                </li>

                <!-- Analytics -->
                <?php if ($role === 'admin'): ?>
                    <li class="nav-item">
                        <a data-bs-toggle="collapse" href="#submenu"><i class="fas fa-bars"></i>
                            <p>Analytics</p><span class="caret"></span>
                        </a>
                        <div class="collapse" id="submenu">
                            <ul class="nav nav-collapse">
                                <li><a data-bs-toggle="collapse" href="#subnav1"><span class="sub-item">users</span><span
                                            class="caret"></span></a></li>
                                <li><a data-bs-toggle="collapse" href="#subnav2"><span
                                            class="sub-item">Transactions</span><span class="caret"></span></a></li>
                                <li><a href="#"><span class="sub-item">Auctions</span></a></li>
                            </ul>
                        </div>
                    </li>
                <?php elseif ($role === 'seller'): ?>
                    <li class="nav-item">
                        <a data-bs-toggle="collapse" href="#submenu"><i class="fas fa-bars"></i>
                            <p>Analytics</p><span class="caret"></span>
                        </a>
                        <div class="collapse" id="submenu">
                            <ul class="nav nav-collapse">
                                <li><a href="#"><span class="sub-item">My Sales</span></a></li>
                                <li><a href="#"><span class="sub-item">My Auctions</span></a></li>
                            </ul>
                        </div>
                    </li>
                <?php elseif ($role === 'buyer'): ?>
                    <li class="nav-item">
                        <a data-bs-toggle="collapse" href="#submenu"><i class="fas fa-bars"></i>
                            <p>Analytics</p><span class="caret"></span>
                        </a>
                        <div class="collapse" id="submenu">
                            <ul class="nav nav-collapse">
                                <li><a href="#"><span class="sub-item">My Purchases</span></a></li>
                            </ul>
                        </div>
                    </li>
                <?php endif; ?>

            </ul>
        </div>
    </div>
</div>
<!-- End Sidebar -->