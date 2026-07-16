import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/public/Home";
import Posts from "./pages/public/Posts";
import DetailPage from "./components/DetailPage";
import PostDetail from "./pages/public/PostDetail";
import Error from "./pages/public/Error";

import LoginPage from "./pages/auth/LoginPage";

import Dashboard from "./pages/admin/Dashboard";
import CreatePost from "./pages/admin/CreatePost";
import UpdatePost from "./pages/admin/UpdatePost";

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <Error />,
      children: [
        { index: true, element: <Home /> },
        { path: "posts", element: <Posts /> },
        { path: "postDetail", element: <PostDetail /> },
        { path: "posts/:id", element: <DetailPage /> },
      ],
    },
    {
      path: "/auth",
      element: <AuthLayout />,
      children: [{ path: "login", element: <LoginPage /> }],
    },
    {
      path: "/admin",
      element: <AdminLayout />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: "create-post", element: <CreatePost /> },
        { path: "update-post/:id", element: <UpdatePost /> },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default App;
