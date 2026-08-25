import { BrowserRouter, Routes, Route } from "react-router-dom";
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
    <BrowserRouter basename="/JwellerDemo">
      <ScrollToTop />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/top-selling" element={<TopSelling />} />
          <Route path="/available-stock" element={<AvailableStock />} />
          <Route path="/collections" element={<Collections />} />
          <Route
            path="/collections/:category"
            element={<CollectionDetail />}
          />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/todays-rates" element={<TodaysRates />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}