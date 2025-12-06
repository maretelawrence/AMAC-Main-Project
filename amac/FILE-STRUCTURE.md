# AMAC Frontend MVC Structure

amac-frontend/

app/

    Controllers/
      BaseController.php
      AuthController.php
      BuyerController.php
      ExporterController.php
      AdminController.php
      ProductController.php
      NegotiationController.php
      AuctionController.php
      DocumentController.php
      DashboardController.php

    Models/
      User.php
      Product.php
      Listing.php
      Negotiation.php
      Document.php
      WarehouseReceipt.php
      Loan.php

    Views/
      layouts/
        main.php
        admin.php
        buyer.php
        exporter.php

      auth/
        login.php
        register.php
        forgot-password.php

      buyer/
        dashboard.php
        browse-products.php
        product.php
        negotiations.php
        orders.php
        profile.php

      exporter/
        dashboard.php
        add-product.php
        inventory.php
        negotiations.php
        warehouse-receipts.php
        profile.php

      admin/
        dashboard.php
        approvals.php
        users.php
        products.php
        loans.php
        documents.php

      components/
        navbar.php
        sidebar.php
        footer.php
        modal.php
        notification-bell.php

      errors/
        404.php
        500.php

    Services/
      ApiService.php
      FirebaseService.php
      DocumentService.php
      NegotiationService.php
      AuthService.php

    Helpers/
      utils.php
      formatters.php
      middleware.php

    Middleware/
      AuthMiddleware.php
      RoleMiddleware.php

public/
index.php
css/
js/
images/
uploads/

routes/
web.php
buyer.php
exporter.php
admin.php

config/
app.php
firebase.php
api.php

composer.json
README.md
.env

# 📌 Quick Explanations

## Controllers

Handle requests from the user, call your Node API, receive data, and load the correct view.

**Example:** Get products → send to view → show to user.

---

## Models

Organize & format the data you get from the API.  
Models turn messy JSON into clean PHP objects.

---

## Views

Your UI: HTML + PHP.  
Views **only display** data — no logic, no API calls.

---

## Services

Reusable code.

- **ApiService.php** → calls your Node API
- **FirebaseService.php** → handles login/token
- **DocumentService.php** → uploading docs
- **NegotiationService.php** → chat & offers
- **AuthService.php** → sessions, user info

---

## Helpers

Small functions used everywhere:

- formatting
- redirects
- date helpers
- validation

---

## Middleware

Protect routes:

- Check if user is logged in
- Check if user is buyer/exporter/admin

---

## Routes

Connect URLs to controllers.

Example:  
`/buyer/dashboard → BuyerController → load dashboard view`

---

## Public Folder

Everything visible to browser:

- CSS
- JS
- images
- uploads
- **index.php** (entry point)

---

## Config

App settings:

- API base URL
- Firebase keys
- global configuration

---

## .env

Private credentials and secrets (never push to GitHub):

- API keys
- Firebase config
- environment mode

---
