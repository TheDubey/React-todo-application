import logo from './logo.svg';
import './App.css';
import { AppRoutes } from './routes/AppRoutes';
import { BrowserRouter,Route,Router,Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

function App() {
  return (
 <BrowserRouter>
   <ToastContainer />
      <AppRoutes />   {/* ✅ now all pages can use useLocation/useNavigate */}
    </BrowserRouter>
  );
}

export default App;
