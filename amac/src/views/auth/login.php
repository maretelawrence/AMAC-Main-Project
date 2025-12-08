<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AMAC</title>
    <link rel="icon" href="<?= $base_url ?>/public/images/landing/logo.png" type="image/x-icon"
        style="border-radius: 50%; object-fit: cover;" />

    <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');

        body {
            margin: 0;
            padding: 0;
            background: #f6f7fc;
            font-family: 'Poppins', sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .login-card {
            width: 100%;
            max-width: 420px;
            background: #fff;
            padding: 40px 40px;
            border-radius: 10px;
            box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.05);
            text-align: left;
        }

        .login-card h2 {
            font-size: 22px;
            margin-bottom: 5px;
            color: #333;
        }

        .login-card p {
            font-size: 14px;
            color: #7e7e7e;
            margin-bottom: 25px;
            line-height: 1.5;
        }

        .input-group {
            margin-bottom: 18px;
        }

        .input-group label {
            font-size: 13px;
            color: #555;
            display: block;
            margin-bottom: 4px;
        }

        .input-group input {
            width: 100%;
            padding: 12px;
            border: 1px solid #e3e3e3;
            border-radius: 5px;
            font-size: 14px;
            outline: none;
            transition: border-color 0.2s;
        }

        .input-group input:focus {
            border-color: #6fd79f;
        }

        .options {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 13px;
            margin-top: 5px;
            margin-bottom: 25px;
        }

        .options label {
            display: flex;
            align-items: center;
            gap: 5px;
            cursor: pointer;
            color: #555;
        }

        .options a {
            color: #6fd79f;
            text-decoration: none;
            cursor: pointer;
        }

        .btn-login {
            width: 100%;
            padding: 13px;
            background: #6fd79f;
            color: #fff;
            font-size: 16px;
            border: none;
            border-radius: 30px;
            cursor: pointer;
            margin-bottom: 20px;
        }

        .divider {
            text-align: center;
            margin-bottom: 20px;
            font-size: 14px;
            color: #777;
        }

        .social-buttons {
            display: flex;
            justify-content: center;
            gap: 18px;
        }

        .social-buttons div {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #fff;
            cursor: pointer;
            font-size: 18px;
        }

        .facebook {
            background: #3b5998;
        }

        .twitter {
            background: #1da1f2;
        }

        .google {
            background: #ea4335;
        }

        /* Popup Styles */
        .popup-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            justify-content: center;
            align-items: start;
            padding-top: 5%;
            z-index: 9999;
        }

        .popup-content {
            background: #fff;
            padding: 30px;
            border-radius: 5px;
            width: 100%;
            max-width: 400px;
            text-align: left;
            position: relative;
            animation: fadeIn 0.5s ease-in-out;
        }

        .popup-content h2 {
            margin-top: 0;
        }

        .close-btn {
            position: absolute;
            top: 12px;
            right: 15px;
            font-size: 22px;
            cursor: pointer;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    </style>
</head>

<body>

    <div class="login-card">

        <h2>Sign In to AMAC</h2>
        <p>Delivering trusted agricultural solutions, quality products, and seamless trading for everyone.</p>

        <form method="POST" action="?url=api_login">
            <?php
            $error = $_GET['error'] ?? '';
            if ($error) {
                echo '<p style="color:red">' . htmlspecialchars($error) . '</p>';
            }
            ?>

            <div class="input-group">
                <label>Enter Email</label>
                <input type="text" name="email" placeholder="Enter Email" required>
            </div>

            <div class="input-group">
                <label>Password</label>
                <input type="password" name="password" placeholder="Enter password" required>
            </div>

            <div class="options">
                <label>
                    <input type="checkbox" name="remember"> Remember me
                </label>

                <a id="forgotPasswordLink">Forgot Password?</a>
            </div>

            <button type="submit" class="btn-login">Log In</button>

        </form>

        <div class="divider">or sign in with</div>

        <div class="social-buttons">
            <div class="facebook">f</div>
            <div class="twitter">t</div>
            <div class="google">G</div>
        </div>

    </div>

    <!-- Forgot Password Popup -->
    <div id="forgotPasswordPopup" class="popup-overlay">
        <div class="popup-content">
            <span class="close-btn">&times;</span>
            <h2>Forgot Password</h2>
            <p>Enter your email to reset your password.</p>
            <form method="POST" action="/forgot_password">
                <div class="input-group">
                    <label>Email</label>
                    <input type="email" name="email" placeholder="Enter your email" required>
                </div>
                <button type="submit" class="btn-login">Submit</button>
            </form>
        </div>
    </div>

    <script>
        // Elements
        const popup = document.getElementById('forgotPasswordPopup');
        const forgotLink = document.getElementById('forgotPasswordLink');
        const closeBtn = document.querySelector('.close-btn');

        // Open popup
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            popup.style.display = 'flex';
        });

        // Close popup
        closeBtn.addEventListener('click', () => {
            popup.style.display = 'none';
        });

        // Close when clicking outside the popup content
        window.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.style.display = 'none';
            }
        });
    </script>

</body>

</html>