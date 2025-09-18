import "react-datepicker/dist/react-datepicker.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import AppContainer from "./AppContainer";
import { Toaster } from "react-hot-toast";
import Home from "./Home/Home";
import Navbar from "./NavBar/Navbar";
import Login from "./Login/Login";
import Register from "./Register/Register";
import { AuthProvider } from "../contexts/AuthContext";
import Homepage from "./User/Homepage/Homepage";
import Profile from "./Profile/Profile";
import Account from "./Account/Account";

const queryClient = new QueryClient();

function App() {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Router basename={process.env.PUBLIC_URL}>
            <Toaster position="top-center" reverseOrder={false} />
            <AppContainer>
              <Navbar />
              <Routes>
                <Route index element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} /> 
                <Route path="/homepage" element={<Homepage />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/account" element={<Account />} />
              </Routes>
            </AppContainer>
          </Router>
          <ReactQueryDevtools initialIsOpen={true} />
        </AuthProvider>
      </QueryClientProvider>
    </div>
  );
}

export default App;