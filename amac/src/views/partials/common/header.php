<?php
session_start(); // Start session

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    // Redirect to login page if not logged in
    header('Location: ?url=login'); // No spaces
    exit();
}
?>


<!DOCTYPE html>
<html lang="en">

<head>
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>AMAC</title>
  <meta content="width=device-width, initial-scale=1.0, shrink-to-fit=no" name="viewport" />
  <link rel="icon" href="<?= $base_url ?>/public/images/landing/logo.png" type="image/x-icon"
    style="border-radius: 50%; object-fit: cover;" />


  <!-- Font Awesome 5 Free -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.2.0/css/all.min.css" />


  <!-- Fonts and icons -->
  <script src="<?= $base_url ?>/public/js/main/plugin/webfont/webfont.min.js"></script>
  <!-- <script>
    WebFont.load({
      google: { families: ["Public Sans:300,400,500,600,700"] },
      custom: {
        families: [
          "Font Awesome 5 Solid",
          "Font Awesome 5 Regular",
          "Font Awesome 5 Brands",
          "simple-line-icons",
        ],
        urls: ["<?= $base_url ?>/public/css/main/fonts.min.css"],
      },
      active: function () {
        sessionStorage.fonts = true;
      },
    });
  </script> -->

  <!-- CSS Files -->
  <link rel="stylesheet" href="<?= $base_url ?>/public/css/main/bootstrap.min.css" />
  <link rel="stylesheet" href="<?= $base_url ?>/public/css/main/plugins.min.css" />
  <link rel="stylesheet" href="<?= $base_url ?>/public/css/main/kaiadmin.min.css" />


  <link rel="stylesheet" href="<?= $base_url ?>/public/css/main/demo.css" />
</head>

<body>
  <div class="wrapper">