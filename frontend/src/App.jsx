// src/App.jsx
import { useState, useEffect } from "react";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import BuyerProducts from "./pages/BuyerProducts";
import BuyerAuctions from "./pages/BuyerAuctions"; // ✅ ADD THIS IMPORT
import BuyerOrders from "./pages/BuyerOrders";
import BuyerOrderDetails from "./pages/BuyerOrderDetails";
import BuyerWallet from "./pages/BuyerWallet";
import SellerAuctions from "./pages/SellerAuctions";
import SellerListings from "./pages/SellerListings";
import SellerOrders from "./pages/SellerOrders";
import SellerOrderDetails from "./pages/SellerOrderDetails";
import SellerWallet from "./pages/SellerWallet";
import SellerSalesAnalytics from "./pages/SellerSalesAnalytics";
import SellerAuctionsAnalytics from "./pages/SellerAuctionsAnalytics";
import MySubscription from "./pages/MySubscription";
import MyTransactions from "./pages/MyTransactions";
import CreateListing from "./pages/CreateListing";
import CreateAuction from "./pages/CreateAuction";
import AuctionDetails from "./pages/AuctionDetails";
import PrepareOrder from "./pages/PrepareOrder";
import AdminUsers from "./pages/AdminUsers";
import AdminAuctions from "./pages/AdminAuctions";
import AdminOrders from "./pages/AdminOrders";
import AdminProducts from "./pages/AdminProducts";
import AdminSupportTickets from "./pages/AdminSupportTickets";
import AdminBroadcast from "./pages/AdminBroadcast";
import AdminUsersAnalytics from "./pages/AdminUsersAnalytics";
import AdminTransactionsAnalytics from "./pages/AdminTransactionsAnalytics";
import AdminAuctionsAnalytics from "./pages/AdminAuctionsAnalytics";
import AdminSubscriptions from "./pages/AdminSubscriptions";
import AdminTransactions from "./pages/AdminTransactions";
import AdminBankDetails from "./pages/AdminBankDetails";
import AdminNotifications from "./pages/AdminNotifications";
import WarehouseDashboard from "./pages/WarehouseDashboard";
import Profile from "./pages/Profile";
import WarehouseReceived from "./pages/WarehouseReceived";
import WarehouseStock from "./pages/WarehouseStock";
import WarehouseDispatch from "./pages/WarehouseDispatch";

function App() {
  const [screen, setScreen] = useState(() => {
    return localStorage.getItem("currentScreen") || "landing";
  });
  const [user, setUser] = useState(null);
  const [selectedAuctionId, setSelectedAuctionId] = useState(() => {
    const saved = localStorage.getItem("selectedAuctionId");
    return saved ? JSON.parse(saved) : null;
  });
  const [selectedOrderId, setSelectedOrderId] = useState(() => {
    const saved = localStorage.getItem("selectedOrderId");
    return saved ? JSON.parse(saved) : null;
  });
  const [selectedBuyerOrderId, setSelectedBuyerOrderId] = useState(() => {
    const saved = localStorage.getItem("selectedBuyerOrderId");
    return saved ? JSON.parse(saved) : null;
  });
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Load user on mount
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        console.log("✅ User loaded from localStorage:", parsed);
      } catch (err) {
        console.error("❌ Failed to parse user:", err);
        localStorage.removeItem("user");
        setScreen("landing");
      }
    } else {
      setScreen("landing");
      localStorage.setItem("currentScreen", "landing");
    }
  }, []);

  // Save screen to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("currentScreen", screen);
  }, [screen]);

  // Save selected IDs to localStorage
  useEffect(() => {
    if (selectedAuctionId) {
      localStorage.setItem("selectedAuctionId", JSON.stringify(selectedAuctionId));
    } else {
      localStorage.removeItem("selectedAuctionId");
    }
  }, [selectedAuctionId]);

  useEffect(() => {
    if (selectedOrderId) {
      localStorage.setItem("selectedOrderId", JSON.stringify(selectedOrderId));
    } else {
      localStorage.removeItem("selectedOrderId");
    }
  }, [selectedOrderId]);

  useEffect(() => {
    if (selectedBuyerOrderId) {
      localStorage.setItem("selectedBuyerOrderId", JSON.stringify(selectedBuyerOrderId));
    } else {
      localStorage.removeItem("selectedBuyerOrderId");
    }
  }, [selectedBuyerOrderId]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("currentScreen");
    localStorage.removeItem("selectedAuctionId");
    localStorage.removeItem("selectedOrderId");
    localStorage.removeItem("selectedBuyerOrderId");
    setScreen("landing");
  };

  if (screen === "landing") {
    return <Landing onLoginClick={() => setScreen("login")} />;
  }

  if (screen === "login") {
    return (
      <Login
        onSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          localStorage.setItem("user", JSON.stringify(loggedInUser));
          setScreen("dashboard");
        }}
      />
    );
  }

  if (screen === "marketplace") {
    return (
      <Marketplace
        user={user}
        onBack={() => setScreen("dashboard")}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "profile") {
    return (
      <Profile
        user={user}
        onBack={() => setScreen("dashboard")}
        onUserUpdate={(updated) => {
          setUser(updated);
          localStorage.setItem("user", JSON.stringify(updated));
        }}
      />
    );
  }

  if (screen === "buyer-products") {
    return (
      <BuyerProducts
        user={user}
        onBack={() => setScreen("dashboard")}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onLogout={handleLogout}
        onViewAuction={(auctionId) => {
          setSelectedAuctionId(auctionId);
          setScreen("buyer-auction-details");
        }}
        onPrepareOrder={(product) => {
          setSelectedProduct(product);
          setScreen("prepare-order");
        }}
      />
    );
  }

  // ✅ NEW: Buyer Auctions Page (List of all auctions)
  if (screen === "buyer-auctions") {
    return (
      <BuyerAuctions
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => setScreen("dashboard")}
        onViewAuction={(auctionId) => {
          setSelectedAuctionId(auctionId);
          setScreen("buyer-auction-details");
        }}
      />
    );
  }

  // ✅ NEW: Buyer Auction Details Page (Single auction with bidding)
  if (screen === "buyer-auction-details") {
    return (
      <AuctionDetails
        mode="buyer"
        auctionId={selectedAuctionId}
        user={user}
        onBack={() => {
          setSelectedAuctionId(null);
          setScreen("buyer-auctions");
        }}
      />
    );
  }

  if (screen === "prepare-order") {
    return (
      <PrepareOrder
        productListing={selectedProduct}
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => {
          setSelectedProduct(null);
          setScreen("buyer-products");
        }}
      />
    );
  }

  if (screen === "buyer-orders") {
    return (
      <BuyerOrders
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => setScreen("dashboard")}
        onViewOrder={(orderId) => {
          setSelectedBuyerOrderId(orderId);
          setScreen("buyer-order-details");
        }}
      />
    );
  }

  if (screen === "my-orders") {
    return (
      <BuyerOrders
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => setScreen("dashboard")}
        onViewOrder={(orderId) => {
          setSelectedBuyerOrderId(orderId);
          setScreen("buyer-order-details");
        }}
      />
    );
  }

  if (screen === "buyer-order-details") {
    return (
      <BuyerOrderDetails
        orderId={selectedBuyerOrderId}
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => {
          setSelectedBuyerOrderId(null);
          setScreen("buyer-orders");
        }}
      />
    );
  }

  if (screen === "buyer-wallet") {
    return (
      <BuyerWallet
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "seller-auctions") {
    return (
      <SellerAuctions
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => setScreen("dashboard")}
        onCreateAuction={() => setScreen("create-auction")}
        onViewAuction={(auctionId) => {
          setSelectedAuctionId(auctionId);
          setScreen("seller-auction-details");
        }}
      />
    );
  }

  if (screen === "seller-listings") {
    return (
      <SellerListings
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => setScreen("dashboard")}
        onCreateListing={() => setScreen("create-listing")}
        onViewListing={(listingId) => {
          console.log("VIEW LISTING", listingId);
        }}
      />
    );
  }

  if (screen === "create-listing") {
    return (
      <CreateListing
        user={user}
        onBack={() => setScreen("seller-listings")}
      />
    );
  }

  if (screen === "seller-orders") {
    return (
      <SellerOrders
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => setScreen("dashboard")}
        onViewOrder={(orderId) => {
          setSelectedOrderId(orderId);
          setScreen("seller-order-details");
        }}
      />
    );
  }

  if (screen === "seller-order-details") {
    return (
      <SellerOrderDetails
        orderId={selectedOrderId}
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => {
          setSelectedOrderId(null);
          setScreen("seller-orders");
        }}
      />
    );
  }

  if (screen === "seller-wallet") {
    return (
      <SellerWallet
        user={user}
        activeView={screen}
        onNavigate={(view) => setScreen(view)}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "create-auction") {
    return (
      <CreateAuction
        user={user}
        onBack={() => setScreen("seller-auctions")}
      />
    );
  }

  if (screen === "seller-auction-details") {
    return (
      <AuctionDetails
        mode="seller"
        auctionId={selectedAuctionId}
        user={user}
        onBack={() => {
          setSelectedAuctionId(null);
          setScreen("seller-auctions");
        }}
      />
    );
  }

  if (screen === "analytics-sales") {
    return (
      <SellerSalesAnalytics
        user={user}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "analytics-my-auctions") {
    return (
      <SellerAuctionsAnalytics
        user={user}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "my-subscription") {
    return (
      <MySubscription
        user={user}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "my-transactions") {
    return (
      <MyTransactions
        user={user}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "admin-users") {
    return <AdminUsers user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-auctions") {
    return <AdminAuctions user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-orders") {
    return <AdminOrders user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-products") {
    return <AdminProducts user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-support") {
    return <AdminSupportTickets user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-broadcast") {
    return <AdminBroadcast user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "analytics-users") {
    return <AdminUsersAnalytics user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "analytics-transactions") {
    return <AdminTransactionsAnalytics user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "analytics-auctions") {
    return <AdminAuctionsAnalytics user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "all-subscriptions") {
    return <AdminSubscriptions user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "all-transactions") {
    return <AdminTransactions user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "bank-details") {
    return <AdminBankDetails user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "notifications") {
    return <AdminNotifications user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "warehouse-dashboard") {
    return <WarehouseDashboard user={user} onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "warehouse-received") {
    return (
      <WarehouseReceived
        user={user}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "warehouse-stock") {
    return (
      <WarehouseStock
        user={user}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "warehouse-dispatch") {
    return (
      <WarehouseDispatch
        user={user}
        onBack={() => setScreen("dashboard")}
      />
    );
  }

  // Default: dashboard
  return (
    <Dashboard
      user={user}
      activeView={screen}
      onNavigate={(view) => setScreen(view)}
      onLogout={handleLogout}
    />
  );
}

export default App;
