import { useState } from "react";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";

function Login() {
   const navigate = useNavigate();

   const [data, setData] = useState({
      name: "",
      email: "",
      password: ""
   });

   function inputHandler(e) {
      const { name, value } = e.target;
      setData(prev => ({ ...prev, [name]: value }));
   }

   function validateEmail(email) {
      const regex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/;
      return regex.test(email);
   }

   function handleSubmit(e) {
      e.preventDefault();

      if (!data.name || !data.email || !data.password) {
         toast.error("All fields are required");
         return;
      }

      if (!validateEmail(data.email)) {
         toast.warn("Invalid email format");
         return;
      }

      // Save user
      localStorage.setItem("userData", JSON.stringify(data));
      localStorage.setItem("loginTime", new Date().getTime().toString());

      toast.success("Login Successful!");

      // Redirect to welcome page
      navigate("/welcome");

      setData({ name: "", email: "", password: "" });
   }

   return (
      <form onSubmit={handleSubmit}>
         <h2>Login</h2>

         <label>Name:</label>
         <input type="text" name="name" value={data.name} onChange={inputHandler} />

         <br /><br />

         <label>Email:</label>
         <input type="text" name="email" value={data.email} onChange={inputHandler} />

         <br /><br />

         <label>Password:</label>
         <input type="password" name="password" value={data.password} onChange={inputHandler} />

         <br /><br />

         <button type="submit">Submit</button>
      </form>
   );
}

export default Login;
