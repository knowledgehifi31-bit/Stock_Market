import { Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
// Components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import StockDetails from "./pages/stockDetails";
import Company from "./pages/Company";
import Watchlist from "./pages/Watchlist";
import News from "./pages/News";
import NewsPage from "./pages/News";
import CompanyDetails from "./pages/CompanyDetails";
import AI from "./pages/AI";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <Navbar />

      <div className="flex">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">

          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/search" element={<Search />} />

            <Route
              path="/stock/:symbol"
              element={<StockDetails />}
            />
            <Route path="/company/:symbol" element={<CompanyDetails/>}  />
            <Route
              path="/company/:symbol"
              element={<Company />}
            />

            <Route
              path="/watchlist"
              element={<Watchlist />}
            />

            <Route
              path="/news"
              element={<News />}
            />
            <Route path="/news" element={<NewsPage />} />
           <Route path="/ai" element={<AI />} />
            <Route path="*" element={<NotFound />} />
            {/* Future Features */}
            {/* <Route path="/ai" element={<AIChat />} /> */}
          </Routes>

        </main>

      </div>
        <Footer />
   
    </div>
  );
}

export default App;