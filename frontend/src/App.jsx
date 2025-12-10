// src/App.jsx
import { useState } from "react";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import BuyerProducts from "./pages/BuyerProducts";
import SellerAuctions from "./pages/SellerAuctions";
import CreateAuction from "./pages/CreateAuction";
import AuctionDetails from "./pages/AuctionDetails";
import PrepareOrder from "./pages/PrepareOrder";
import AdminUsers from "./pages/AdminUsers";
import WarehouseDashboard from "./pages/WarehouseDashboard";

function App() {
  const [screen, setScreen] = useState("landing");
  const [user, setUser] = useState(null); // { uid, email } after login

  if (screen === "landing") {
    return <Landing onLoginClick={() => setScreen("login")} />;
  }

  if (screen === "login") {
    return (
      <Login
        onSuccess={(uid, email) => {
          setUser({ uid, email });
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
        onViewAuction={() => setScreen("buyer-auction-details")}
        onPrepareOrder={() => setScreen("prepare-order")}
      />
    );
  }

  if (screen === "prepare-order") {
    return <PrepareOrder onBack={() => setScreen("buyer-products")} />;
  }

  if (screen === "seller-auctions") {
    return (
      <SellerAuctions
        onBack={() => setScreen("dashboard")}
        onCreateAuction={() => setScreen("create-auction")}
        onViewAuction={() => setScreen("seller-auction-details")}
      />
    );
  }

  if (screen === "create-auction") {
    return <CreateAuction onBack={() => setScreen("seller-auctions")} />;
  }

  if (screen === "seller-auction-details") {
    return (
      <AuctionDetails
        mode="seller"
        onBack={() => setScreen("seller-auctions")}
      />
    );
  }

  if (screen === "buyer-auction-details") {
    return (
      <AuctionDetails
        mode="buyer"
        onBack={() => setScreen("buyer-products")}
      />
    );
  }

  if (screen === "admin-users") {
    return <AdminUsers onBack={() => setScreen("dashboard")} />;
  }

  if (screen === "warehouse-dashboard") {
    return <WarehouseDashboard onBack={() => setScreen("dashboard")} />;
  }

  return (
    <Dashboard
      user={user}
      onLogout={() => {
        setUser(null);
        setScreen("landing");
      }}
      onOpenMarketplace={() => setScreen("marketplace")}
      onOpenBuyerProducts={() => setScreen("buyer-products")}
      onOpenSellerAuctions={() => setScreen("seller-auctions")}
      onOpenAdminUsers={() => setScreen("admin-users")}
      onOpenWarehouse={() => setScreen("warehouse-dashboard")}
    />
  );
}

export default App;
