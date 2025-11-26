import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { SidebarProvider } from "./components/ui/sidebar";
import { AppSidebar } from "./components/layout/app-sidebar";
import { CatalogLayout } from "./cases/catalog/components/catalog-layout";
import { CartPage } from "./cases/cart/components/cart-page";

function App() {
  return (
    <div className="wrapper">
      <SidebarProvider>
        <AppSidebar />
        <main className="w-full">
          <Routes>
            <Route path="/catalog" element={<CatalogLayout />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/" element={<CatalogLayout />} />
          </Routes>
        </main>
      </SidebarProvider>
      <ToastContainer />
    </div>
  );
}

export default App;
