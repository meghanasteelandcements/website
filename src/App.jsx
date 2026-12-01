import { lazy } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";

// Secondary pages load on demand, keeping the first visit light.
const ProductCatalogue = lazy(() => import("./pages/ProductCatalogue/ProductCatalogue"));
const MaterialGuide = lazy(() => import("./pages/MaterialGuide/MaterialGuide"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="products" element={<ProductCatalogue />} />
                <Route path="material-guide" element={<MaterialGuide />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}
