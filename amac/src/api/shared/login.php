<?php
session_start();

$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '123456';

// API URL
$apiUrl = "https://amac-apis.onrender.com/login/";

// Prepare data
$data = json_encode([
    'email' => $email,
    'password' => $password
]);

// Initialize cURL
$ch = curl_init($apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);

// Execute request
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// Decode API response
$result = json_decode($response, true);

if ($httpCode === 200) {
    // Login successful – store all data in session
    $_SESSION['user_id'] = $result['uid'] ?? '';
    $_SESSION['email'] = $result['email'] ?? '';
    $_SESSION['first_name'] = $result['firstName'] ?? '';
    $_SESSION['last_name'] = $result['lastName'] ?? '';
    $_SESSION['username'] = $result['username'] ?? '';
    $_SESSION['role'] = $result['role'] ?? '';
    $_SESSION['profile_image'] = $result['profileImage'] ?? '';
    $_SESSION['approved'] = $result['approved'] ?? false;
    $_SESSION['phone'] = $result['phone'] ?? '';
    $_SESSION['address'] = $result['address'] ?? '';

    // Redirect to dashboard
    header('Location: ?url=dash');
    exit();
} else {
    // Login failed
    $error = $result['error'] ?? 'Login failed';
    header('Location: ?url=login&error=' . urlencode($error));
    exit();
}
