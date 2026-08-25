import { HashRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import TopSelling from "./pages/TopSelling";
import AvailableStock from "./pages/AvailableStock";
import Collections from "./pages/Collections";
import CollectionDetail from "./pages/CollectionDetail";
import ProductDetails from "./pages/ProductDetails";
import TodaysRates from "./pages/TodaysRates";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />

      <Navbar />

      <main>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Main Pages */}
          <Route path="/top-selling" element={<TopSelling />} />
          <Route path="/available-stock" element={<AvailableStock />} />
          <Route path="/collections" element={<Collections />} />

          {/* Collection Details */}
          <Route
            path="/collections/:category"
            element={<CollectionDetail />}
          />

          {/* Product Details */}
          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* Other Pages */}
          <Route path="/todays-rates" element={<TodaysRates />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </HashRouter>
  );
}