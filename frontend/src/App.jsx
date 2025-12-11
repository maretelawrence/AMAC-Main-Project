// src/App.jsx
import { useState, useEffect } from "react";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import BuyerProducts from "./pages/BuyerProducts";
import BuyerOrders from "./pages/BuyerOrders";
import BuyerOrderDetails from "./pages/BuyerOrderDetails";
import BuyerWallet from "./pages/BuyerWallet";
import SellerAuctions from "./pages/SellerAuctions";
import SellerListings from "./pages/SellerListings";
import SellerOrders from "./pages/SellerOrders";
import SellerOrderDetails from "./pages/SellerOrderDetails";
import SellerWallet from "./pages/SellerWallet";
import CreateListing from "./pages/CreateListing";
import CreateAuction from "./pages/CreateAuction";
import AuctionDetails from "./pages/AuctionDetails";
import PrepareOrder from "./pages/PrepareOrder";
import AdminUsers from "./pages/AdminUsers";
import AdminAuctions from "./pages/AdminAuctions";
import AdminOrders from "./pages/AdminOrders";
import AdminProducts from "./pages/AdminProducts";
import AdminSupportTickets from "./pages/AdminSupportTickets";
import AdminBroadcast from "./pages/AdminBroadcast";      // NEW
import WarehouseDashboard from "./pages/WarehouseDashboard";

function App() {
  const [screen, setScreen] = useState("landing");
  const [user, setUser] = useState(null);
  const [selectedAuctionId, setSelectedAuctionId] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [selectedBuyerOrderId, setSelectedBuyerOrderId] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser(parsed);
      setScreen("dashboard");
    }
  }, []);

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
    return <Marketplace onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "buyer-products") {
    return (
      <BuyerProducts
        onBack={() => setScreen("dashboard")}
        onViewAuction={(auctionId) => {
          setSelectedAuctionId(auctionId);
          setScreen("buyer-auction-details");
        }}
        onPrepareOrder={() => setScreen("prepare-order")}
      />
    );
  }

  if (screen === "prepare-order") {
    return <PrepareOrder onBack={() => setScreen("buyer-products")} />;
  }

  if (screen === "buyer-orders") {
    return (
      <BuyerOrders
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
        onBack={() => {
          setSelectedBuyerOrderId(null);
          setScreen("buyer-orders");
        }}
      />
    );
  }

  if (screen === "buyer-wallet") {
    return <BuyerWallet onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "seller-auctions") {
    return (
      <SellerAuctions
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
        onBack={() => setScreen("dashboard")}
        onCreateListing={() => setScreen("create-listing")}
        onViewListing={(listingId) => {
          console.log("VIEW LISTING", listingId);
        }}
      />
    );
  }

  if (screen === "create-listing") {
    return <CreateListing onBack={() => setScreen("seller-listings")} />;
  }

  if (screen === "seller-orders") {
    return (
      <SellerOrders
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
        onBack={() => {
          setSelectedOrderId(null);
          setScreen("seller-orders");
        }}
      />
    );
  }

  if (screen === "seller-wallet") {
    return <SellerWallet onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "create-auction") {
    return <CreateAuction onBack={() => setScreen("seller-auctions")} />;
  }

  if (screen === "seller-auction-details") {
    return (
      <AuctionDetails
        mode="seller"
        auctionId={selectedAuctionId}
        onBack={() => {
          setSelectedAuctionId(null);
          setScreen("seller-auctions");
        }}
      />
    );
  }

  if (screen === "buyer-auction-details") {
    return (
      <AuctionDetails
        mode="buyer"
        auctionId={selectedAuctionId}
        onBack={() => {
          setSelectedAuctionId(null);
          setScreen("buyer-products");
        }}
      />
    );
  }

  if (screen === "admin-users") {
    return <AdminUsers onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-auctions") {
    return <AdminAuctions onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-orders") {
    return <AdminOrders onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-products") {
    return <AdminProducts onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-support") {
    return <AdminSupportTickets onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "admin-broadcast") {
    return <AdminBroadcast onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "warehouse-dashboard") {
    return <WarehouseDashboard onBack={() => setScreen("dashboard")} />;
  }

  // Default: dashboard
  return (
    <Dashboard
      user={user}
      activeView={screen}
      onLogout={() => {
        setUser(null);
        localStorage.removeItem("user");
        setScreen("landing");
      }}
      onOpenMarketplace={() => setScreen("marketplace")}
      onOpenBuyerProducts={() => setScreen("buyer-products")}
      onOpenBuyerOrders={() => setScreen("buyer-orders")}
      onOpenBuyerWallet={() => setScreen("buyer-wallet")}
      onOpenSellerAuctions={() => setScreen("seller-auctions")}
      onOpenSellerListings={() => setScreen("seller-listings")}
      onOpenSellerOrders={() => setScreen("seller-orders")}
      onOpenSellerWallet={() => setScreen("seller-wallet")}
      onOpenAdminUsers={() => setScreen("admin-users")}
      onOpenAdminAuctions={() => setScreen("admin-auctions")}
      onOpenAdminOrders={() => setScreen("admin-orders")}
      onOpenAdminProducts={() => setScreen("admin-products")}
      onOpenAdminSupport={() => setScreen("admin-support")}
      onOpenAdminBroadcast={() => setScreen("admin-broadcast")}  
      onOpenWarehouse={() => setScreen("warehouse-dashboard")}
    />
  );
}

export default App;
