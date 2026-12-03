"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useShop } from "../context/ShopContext";
import DesktopHeader from "../components/DesktopHeader";
import MobileHeader from "../components/MobileHeader";
import WelcomeView from "../components/WelcomeView";
import HeroBanner from "../components/HeroBanner";
import TrustBadges from "../components/TrustBadges";
import ProductGrid from "../components/ProductGrid";
import StoreFooter from "../components/StoreFooter";
import MobileHomeView from "../components/MobileHomeView";
import ProductDetailModal from "../components/ProductDetailModal";
import CartDrawer from "../components/CartDrawer";
import WishlistDrawer from "../components/WishlistDrawer";
import CheckoutModal from "../components/CheckoutModal";
import OrderSuccessModal from "../components/OrderSuccessModal";
import TrackOrderModal from "../components/TrackOrderModal";
import AccountModal from "../components/AccountModal";
import MobileBottomNav from "../components/MobileBottomNav";
import AuthModal from "../components/AuthModal";

function HomePageContent() {
  const { currentUser, activeNavTab } = useShop();
  const searchParams = useSearchParams();
  const isWelcomePreview = searchParams.get("preview") === "welcome";

  // Always land on Welcome page when visiting / unless a signed-in customer switches to Shop
  const isWelcomeView =
    Boolean(isWelcomePreview) ||
    !currentUser ||
    currentUser.role === "ADMIN" ||
    activeNavTab === "Welcome";

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[#FAF6F0] text-[#4F2D1C]">
      {/* Mobile Header (Fixed at top for visitor/welcome view) */}
      {isWelcomeView && (
        <div className="lg:hidden shrink-0">
          <MobileHeader isWelcomePreview={isWelcomePreview} />
        </div>
      )}

      {/* Desktop Luxury Header (Fixed at top) */}
      <div className="hidden lg:block shrink-0">
        <DesktopHeader isWelcomePreview={isWelcomePreview} />
      </div>

      {/* Before sign in or on initial load: render Welcome View */}
      {isWelcomeView ? (
        <main
          id="welcome-scroll-container"
          className="flex-1 h-full overflow-y-auto min-w-0 p-4 sm:p-6 lg:p-10 max-w-6xl mx-auto pb-16 w-full"
        >
          <WelcomeView />
        </main>
      ) : (
        <>
          {/* 1. Mobile View (Scrollable on < lg screens) */}
          <div
            id="mobile-scroll-container"
            className="lg:hidden flex-1 overflow-y-auto min-h-0"
          >
            <MobileHomeView />
          </div>

          {/* 2. Desktop Full-Width & Frictionless Layout */}
          <div className="hidden lg:flex flex-1 overflow-hidden w-full min-h-0">
            {/* Full-Width Main Stage */}
            <main
              id="main-scroll-container"
              className="flex-1 h-full overflow-y-auto min-w-0 p-4 lg:p-8 max-w-[1550px] mx-auto pb-16 w-full"
            >
              <HeroBanner />
              <TrustBadges />
              <ProductGrid />
              <StoreFooter />
            </main>
          </div>
        </>
      )}

      {/* Modals & Interactive Overlays */}
      <ProductDetailModal />
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderSuccessModal />
      <TrackOrderModal />
      <AccountModal />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomePageContent />
    </Suspense>
  );
}
