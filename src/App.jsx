import { Navigate, Routes, Route } from "react-router-dom";
import "./App.css";
import { ItemListContainer } from "./componets/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./componets/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./componets/Cart/CartView";
import { ProductFormContainer } from "./componets/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./componets/adminComponents/ProductSuccess";
import { PublicLayout } from "./componets/layouts/PublicLayout";
import { AdminLayout } from "./componets/layouts/AdminLayouts";
import { ProtectedRoute } from "./componets/ProtectedRoute/ProtectedRoute";
import { Login } from "./componets/Login/Login";
import { Dashboard } from "./componets/adminComponents/Dashboard/Dashboard";

function App() {
  return (
    <>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/cart" element={<CartView />} />
          <Route path="/product/:id" element={<ItemDetailContainer />} />
        </Route>
        {/*Login por fuera para acceder si no estamos logueados*/}
        <Route path="/admin/login" element={<Login />} />
        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {/* ADMIN ROUTES */}
          <Route index element={<Navigate to={"dashboard"} />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route
            path="/admin/products/new"
            element={<ProductFormContainer />}
          />
          <Route
            path="/admin/products/success/:id"
            element={<ProductSuccess />}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
