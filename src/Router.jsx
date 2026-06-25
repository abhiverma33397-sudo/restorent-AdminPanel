import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./Pages/Layout/Layout";
import Dashboard from "./Pages/Admin/Dashboard/Dashboard";
import Orders from "./Pages/Admin/Orders/Orders";
import Menu from "./Pages/Admin/Menu/Menu";
import Billing from "./Pages/Admin/Bill/Billing";
import BillPrint from "./Pages/Admin/Bill/BillPrint";
import AddItem from "./Pages/Admin/Menu/AddItem";
import EditItem from "./Pages/Admin/Menu/EditItem";
import AdminLogin from "./Pages/Admin/LoginPage/AdminLogin";
import Staff from "./Pages/Admin/Staff/Staff";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLogin />} />

        <Route path="/admin" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="menu" element={<Menu />} />
          <Route path="orders" element={<Orders />} />
          <Route path="billing" element={<Billing />} />
          <Route path="bill-print" element={<BillPrint />} />
          <Route path="add-item" element={<AddItem />} />
          <Route path="edit-item/:id" element={<EditItem />} />
          <Route path="staff" element={<Staff />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
