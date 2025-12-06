# AMAC Frontend - Simplified Structure

amac-frontend/

    public/
      index.php       # Entry point
      css/            # Stylesheets
      js/             # JavaScript files
      images/         # Images and assets

    src/
      api/
        BaseUrl.php   
        buyer/
        exporter/
        admin/
        general/    

      views/
        layouts/
          main.php

        auth/
          login.php
          register.php
          forgot-password.php

        buyer/
          dashboard.php
          browse-products.php
          product.php
          profile.php

        exporter/
          dashboard.php
          add-product.php
          inventory.php
          profile.php

        admin/
          dashboard.php
          approvals.php

        components/
          navbar.php
          sidebar.php
          footer.php

    helpers/
      utils.php

    index.php             # Handles routing & data fetching

    routes.php              # Maps URLs to views
    config.php              # App & API configuration
    composer.json
    .env                    # Private keys & secrets

# 📌 Quick Explanations

## ApiClient.php

Centralized class to call all your Node APIs.  
Example methods: `getProducts()`, `getProduct($id)`, `login($credentials)`, `getOrders()`.  

---

## Views

Only handle **displaying data** (HTML + PHP).  
No API calls or logic should go inside views.

---

## index.php (src)

Fetches data from `ApiClient.php` and passes it to the views.

---

## routes.php

Maps URLs to views, e.g., `/buyer-dashboard → dashboard.php`.  
No need for separate controllers for each module.

---

## helpers/utils.php

Optional small functions for formatting, redirects, validation, etc.

---

## Public Folder

All browser-accessible files (CSS, JS, images).  
`index.php` here can serve as the main entry point if using rewrite rules.

---


