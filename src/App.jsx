import { Routes, Route } from "react-router-dom";
import "./App.css";
import { Header } from "./componets/Header/Header";
import { Footer } from "./componets/Footer/Footer";
import { ItemListContainer } from "./componets/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./componets/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./componets/Cart/CartView";
import { ProductFormContainer } from "./componets/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./componets/adminComponents/ProductSuccess";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/cart" element={<CartView />} />
          <Route path="/product/:id" element={<ItemDetailContainer />} />

          {/* ADMIN ROUTES */}
          <Route path="/admim" element={<ProductFormContainer />} />
          <Route
            path="/admin/products/success/:id"
            element={<ProductSuccess />}
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
