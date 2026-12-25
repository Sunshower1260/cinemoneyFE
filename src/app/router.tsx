import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import { BookingPage } from "@/pages/BookingPage";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { MyTicketsPage } from "@/pages/MyTicketsPage";
import { WalletPage } from "@/pages/WalletPage";
import { MainLayout } from "@/shared/components/MainLayout";
//import { ProtectedRoute } from "@/shared/components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "wallet", element: <WalletPage /> },
      { path: "booking/:showtimeId", element: <BookingPage /> },
      { path: "my-tickets", element: <MyTicketsPage /> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
