<?php
session_start();

// Redirect if not logged in
if (!isset($_SESSION['user_id'])) {
    header('Location: ?url=login');
    exit();
}

// Prepare user data
$fullName = trim(($_SESSION['first_name'] ?? '') . ' ' . ($_SESSION['last_name'] ?? ''));
$email = $_SESSION['email'] ?? '';
$phone = $_SESSION['phone'] ?? '';
$address = $_SESSION['address'] ?? '';
$username = $_SESSION['username'] ?? '';
$role = $_SESSION['role'] ?? '';
$approved = $_SESSION['approved'] ? 'Yes' : 'No';
$profileImage = $_SESSION['profile_image'] ?? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkfS2AztLp2OIzwRRI7_O9dLKJx_fwaRwSkQ&s';
?>

<div class="container">
    <div class="page-inner">
        <div class="row">
            <!-- Profile Info Card -->
            <div class="col-md-4">
                <div class="card">
                    <div class="card-header">
                        <h4 class="card-title">My Profile</h4>
                    </div>
                    <div class="card-body text-center">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkfS2AztLp2OIzwRRI7_O9dLKJx_fwaRwSkQ&s" alt="Profile Picture"
                            class="rounded-circle mb-3" width="150" height="150">
                             <h5 class="mb-1 py-2 fw-bold"><?= htmlspecialchars($username) ?></h5>
                        <h5 class="mb-1 fw-bold"><?= htmlspecialchars($fullName) ?></h5>
                        <p class="text-muted  py2"><?= htmlspecialchars($email) ?></p>
                        <button type="button" class="btn btn-primary form-control fw-bold  my-4" data-bs-toggle="modal"
                            data-bs-target="#editProfileModal">
                            Edit Profile
                        </button>
                    </div>
                </div>
            </div>

            <!-- Profile Details / Form -->
            <div class="col-md-8">
                <div class="card">
                    <div class="card-header">
                        <h4 class="card-title">Profile Details</h4>
                    </div>
                    <div class="card-body">
                        <form method="POST" action="?url=update_profile" enctype="multipart/form-data">
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label for="fullName" class="form-label">Full Name</label>
                                    <input type="text" class="form-control" id="fullName" name="full_name"
                                        value="<?= htmlspecialchars($fullName) ?>">
                                </div>
                                <div class="col-md-6">
                                    <label for="username" class="form-label">Username</label>
                                    <input type="text" class="form-control" id="username" name="username"
                                        value="<?= htmlspecialchars($username) ?>">
                                </div>
                            </div>

                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label for="email" class="form-label">Email</label>
                                    <input type="email" class="form-control" id="email" name="email"
                                        value="<?= htmlspecialchars($email) ?>">
                                </div>
                                <div class="col-md-6">
                                    <label for="role" class="form-label">Role</label>
                                    <input type="text" class="form-control" id="role" name="role"
                                        value="<?= htmlspecialchars($role) ?>" readonly>
                                </div>
                            </div>

                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label for="phone" class="form-label">Phone</label>
                                    <input type="text" class="form-control" id="phone" name="phone"
                                        value="<?= htmlspecialchars($phone) ?>">
                                </div>
                                <div class="col-md-6">
                                    <label for="approved" class="form-label">Approved</label>
                                    <input type="text" class="form-control" id="approved" name="approved"
                                        value="<?= htmlspecialchars($approved) ?>" readonly>
                                </div>
                            </div>

                            <div class="mb-3">
                                <label for="address" class="form-label">Address</label>
                                <input type="text" class="form-control" id="address" name="address"
                                    value="<?= htmlspecialchars($address) ?>">
                            </div>

                            <div class="mb-3">
                                <label for="profileImage" class="form-label">Profile Image</label>
                                <input type="file" class="form-control" id="profileImage" name="profile_image">
                            </div>

                           
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<!-- Edit Profile Modal -->
<div class="modal fade" id="editProfileModal" tabindex="-1" aria-labelledby="editProfileModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="editProfileModalLabel">Edit Profile</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <form method="POST" action="?url=update_profile" enctype="multipart/form-data">
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label for="modalFullName" class="form-label">Full Name</label>
                            <input type="text" class="form-control" id="modalFullName" name="full_name"
                                value="<?= htmlspecialchars($fullName) ?>">
                        </div>
                        <div class="col-md-6">
                            <label for="modalUsername" class="form-label">Username</label>
                            <input type="text" class="form-control" id="modalUsername" name="username"
                                value="<?= htmlspecialchars($username) ?>">
                        </div>
                    </div>

                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label for="modalEmail" class="form-label">Email</label>
                            <input type="email" class="form-control" id="modalEmail" name="email"
                                value="<?= htmlspecialchars($email) ?>">
                        </div>
                        <div class="col-md-6">
                            <label for="modalPhone" class="form-label">Phone</label>
                            <input type="text" class="form-control" id="modalPhone" name="phone"
                                value="<?= htmlspecialchars($phone) ?>">
                        </div>
                    </div>

                    <div class="mb-3">
                        <label for="modalAddress" class="form-label">Address</label>
                        <input type="text" class="form-control" id="modalAddress" name="address"
                            value="<?= htmlspecialchars($address) ?>">
                    </div>

                    <div class="mb-3">
                        <label for="modalProfileImage" class="form-label">Profile Image</label>
                        <input type="file" class="form-control" id="modalProfileImage" name="profile_image">
                    </div>

                    <div class="text-end">
                        <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>
