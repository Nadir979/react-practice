
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';


function Welcome () {

   const navigate = useNavigate();

   function handleLogout() {
      localStorage.removeItem("userData");
      localStorage.removeItem("loginTime");
      toast.info("Logged out successfully.");
      navigate("/");
   }

   return (
      <div className="welcome-container">
         <h1>🎉 Welcome </h1>

         <p style={{ fontSize: "0.9rem", color: "white" }}>
            You have to login again after 5 minutes.
         </p>

         <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
   );
}

export default Welcome;
