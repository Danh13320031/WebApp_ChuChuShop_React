import ErrorLayout from "../layouts/ErrorLayout";
import MainLayout from "../layouts/MainLayout";
import Cart from "../pages/cart/Cart";
import NotFound from "../pages/error/NotFound";
import Home from "../pages/home/Home";
import ProductDetail from "../pages/product-detail/ProductDetail";
import Product from "../pages/product/Product";

const routes = [
  {
    path: "",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/category",
        element: <Product />,
      },
      {
        path: "/product/:id",
        element: <ProductDetail />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },

  {
    path: "*",
    element: <ErrorLayout />,
    children: [
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
];

export default routes;
