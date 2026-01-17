import React from 'react'


import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import Home from "./pages/Auth/Dashboard/Home";
import Income from "./pages/Auth/Dashboard/Income";
import Expense from './pages/Auth/Dashboard/Expense';
import Settings from './pages/Auth/Dashboard/Settings';
import UserProvider from './context/userContext';
import { Toaster } from 'react-hot-toast';



const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token");
  return isAuthenticated ? (
    <Navigate to="/dashboard" />
  ) : (
    <Navigate to="/login" />
  );
};

const App = () => {
  return(
       
      <UserProvider>
        <div>
           <Router>
            <Routes>
              <Route path="/" element={<Root />}></Route>
              <Route path="/login" exact element={<Login />}></Route>
              <Route path="/signup" exact element={<SignUp />}></Route>
              <Route path="/dashboard" exact element={<Home />}></Route>
              <Route path="/income" exact element={<Income />}></Route>
              <Route path="/expense" exact element={<Expense />}></Route>
              <Route path="/settings" exact element={<Settings />}></Route>
            </Routes>
          </Router>
        </div>

        <Toaster
          toastOptions={{
            className: "",
            style: {
              fontSize:'13px'
            },
          }}
        />
      </UserProvider>     
   );
};

export default App;

