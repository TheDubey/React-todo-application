import { BrowserRouter, Route, Routes } from "react-router-dom";
import React from "react";
import { LoginUser } from "../pages/LoginUser";
import { RegisteresUser} from "../pages/RegisteresUser"
import { UserList } from "../pages/UserList";
import {AddUser} from "../pages/AddUser"


export const AppRoutes = () => {
  return (
  
      <Routes>
        <Route path="/" element={<LoginUser />} />
        <Route path="/register" element = {<RegisteresUser />} />
        <Route path="/userlist" element = {<UserList />} />
        <Route path="/addUser" element = {<AddUser />} />
         <Route path="/edit-user/:id" element={<AddUser />} />

      </Routes>

  );
};
