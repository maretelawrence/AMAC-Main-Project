<?php
include_once 'config.php';

$warehouseUsersUrl = API_BASE_URL . "/warehouse-users";
$addUserUrl = API_BASE_URL . "/add-user";

$successMsg = '';
$errorMsg = '';

// Handle Add warehouse form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['add_warehouse'])) {
    $data = [
        'username' => $_POST['username'] ?? '',
        'firstName' => $_POST['firstName'] ?? '',
        'lastName' => $_POST['lastName'] ?? '',
        'email' => $_POST['email'] ?? '',
        'phone' => $_POST['phone'] ?? '',
        'address' => $_POST['address'] ?? '',
        'role' => 'warehouse', // auto-set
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
        $errorMsg = "Failed to add warehouse user.";
    } else {
        $resData = json_decode($result, true);
        if (!empty($resData['success'])) {
            $successMsg = "warehouse user added successfully!";
        } else {
            $errorMsg = $resData['error'] ?? "Unknown error.";
        }
    }
}

// Fetch existing warehouse users
$warehouseUsers = [];
try {
    $response = file_get_contents($warehouseUsersUrl);
    $data = json_decode($response, true);
    if ($data && isset($data['users'])) {
        $warehouseUsers = $data['users'];
    }
} catch (Exception $e) {
    $warehouseUsers = [];
}
?>

<div class="container ">
    <div class="page-inner">
        <div class="col-md-12">
            <div class="card">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <h4 class="card-title">AMAC warehouse Users</h4>
                    <!-- Add warehouse Button -->
                    <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addwarehouseModal">
                        Add warehouse User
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
                        <table id="warehouse-users-datatables" class="display table table-striped table-hover">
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
                                <?php if (!empty($warehouseUsers)): ?>
                                    <?php foreach ($warehouseUsers as $user): ?>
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
                                        <td colspan="7" class="text-center text-danger">No warehouse users found.</td>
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

<!-- Add warehouse Modal -->
<div class="modal fade" id="addwarehouseModal" tabindex="-1" aria-labelledby="addwarehouseModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <form method="POST">
                <input type="hidden" name="add_warehouse" value="1">
                <div class="modal-header">
                    <h5 class="modal-title" id="addwarehouseModalLabel">Add warehouse User</h5>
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
                    <button type="submit" class="btn btn-primary">Add warehouse</button>
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
    document.addEventListener("DOMContentLoaded", function () {
        $('#warehouse-users-datatables').DataTable();
    });
</script>