import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Welcome from "./pages/Welcome";
import ToastMessageCustom from "./components/ToastMessage";
import './App.css';

const App = () => {
  return (
    <>
      <ToastMessageCustom />
      

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/welcome" element={<Welcome />} />
        </Routes>
      
    </>

  );
};

export default App;
