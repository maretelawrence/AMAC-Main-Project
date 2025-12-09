<?php
include_once 'config.php';

$adminUsersUrl = API_BASE_URL . "/admin-users";
$addUserUrl = API_BASE_URL . "/add-user";

$successMsg = '';
$errorMsg = '';

// Handle Add Admin form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['add_admin'])) {
    $data = [
        'username' => $_POST['username'] ?? '',
        'firstName' => $_POST['firstName'] ?? '',
        'lastName' => $_POST['lastName'] ?? '',
        'email' => $_POST['email'] ?? '',
        'phone' => $_POST['phone'] ?? '',
        'address' => $_POST['address'] ?? '',
        'role' => 'admin', // auto-set
        'profileImage' => $_POST['profileImage'] ?? ''
    ];

    // Call the add-user API
    $options = [
        'http' => [
            'header' => "Content-type: application/json\r\n",
            'method' => 'POST',
            'content' => json_encode($data),
        ],
    ];
    $context = stream_context_create($options);
    $result = @file_get_contents($addUserUrl, false, $context);

    if ($result === FALSE) {
        $errorMsg = "Failed to add admin user.";
    } else {
        $resData = json_decode($result, true);
        if (!empty($resData['success'])) {
            $successMsg = "Admin user added successfully!";
        } else {
            $errorMsg = $resData['error'] ?? "Unknown error.";
        }
    }
}

// Fetch existing admin users
$adminUsers = [];
try {
    $response = file_get_contents($adminUsersUrl);
    $data = json_decode($response, true);
    if ($data && isset($data['users'])) {
        $adminUsers = $data['users'];
    }
} catch (Exception $e) {
    $adminUsers = [];
}
?>

<div class="container ">
    <div class="page-inner">
        <div class="col-md-12">
            <div class="card">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <h4 class="card-title">AMAC Admin Users</h4>
                    <!-- Add Admin Button -->
                    <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addAdminModal">
                        Add Admin User
                    </button>
                </div>

                <div class="card-body">
                    <!-- Success/Error Messages -->
                    <?php if ($successMsg): ?>
                        <div class="alert alert-success"><?= htmlspecialchars($successMsg) ?></div>
                    <?php endif; ?>
                    <?php if ($errorMsg): ?>
                        <div class="alert alert-danger"><?= htmlspecialchars($errorMsg) ?></div>
                    <?php endif; ?>

                    <div class="table-responsive">
                        <table id="admin-users-datatables" class="display table table-striped table-hover">
                            <thead>
                                <tr>
                                    <th>Full Name</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Phone</th>
                                    <th>Status</th>
                                    <th>Created At</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php if (!empty($adminUsers)): ?>
                                    <?php foreach ($adminUsers as $user): ?>
                                        <tr>
                                            <td><?= htmlspecialchars(($user['firstName'] ?? '') . ' ' . ($user['lastName'] ?? '')) ?>
                                            </td>
                                            <td><?= htmlspecialchars($user['username'] ?? '') ?></td>
                                            <td><?= htmlspecialchars($user['email'] ?? '') ?></td>
                                            <td><?= htmlspecialchars($user['role'] ?? '') ?></td>
                                            <td><?= htmlspecialchars($user['phone'] ?? '') ?></td>
                                            <td><?= htmlspecialchars($user['role'] ?? '') ?></td>
                                            <td>
                                                <?php
                                                $created = $user['createdAt'] ?? null;
                                                if (is_array($created) && isset($created['_seconds'])) {
                                                    echo date("Y-m-d H:i:s", $created['_seconds']);
                                                } elseif (is_string($created)) {
                                                    echo htmlspecialchars($created);
                                                } else {
                                                    echo "—";
                                                }
                                                ?>
                                            </td>
                                        </tr>
                                    <?php endforeach; ?>
                                <?php else: ?>
                                    <tr>
                                        <td colspan="7" class="text-center text-danger">No admin users found.</td>
                                    </tr>
                                <?php endif; ?>
                            </tbody>
                            <tfoot>
                                <tr>
                                    <th>Full Name</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Phone</th>
                                    <th>Status</th>
                                    <th>Created At</th>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Add Admin Modal -->
<div class="modal fade" id="addAdminModal" tabindex="-1" aria-labelledby="addAdminModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <form method="POST">
                <input type="hidden" name="add_admin" value="1">
                <div class="modal-header">
                    <h5 class="modal-title" id="addAdminModalLabel">Add Admin User</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-3">
                        <label>First Name</label>
                        <input type="text" name="firstName" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label>Last Name</label>
                        <input type="text" name="lastName" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label>Username</label>
                        <input type="text" name="username" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label>Email</label>
                        <input type="email" name="email" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label>Phone</label>
                        <input type="text" name="phone" class="form-control">
                    </div>
                    <div class="mb-3">
                        <label>Address</label>
                        <input type="text" name="address" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label>Profile Image URL</label>
                        <input type="text" name="profileImage" class="form-control">
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="submit" class="btn btn-primary">Add Admin</button>
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
    document.addEventListener("DOMContentLoaded", function () {
        $('#admin-users-datatables').DataTable();
    });
</script>