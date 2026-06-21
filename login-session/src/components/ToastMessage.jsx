import React from 'react';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './ToastMessage.css';

const ToastMessageCustom = () => {


   return (
      <div>
         <ToastContainer
            toastClassName='toast-custom'
            // bodyClassName='toast-body-custom'
            position="top-center"
            closeOnClick
            autoClose={2000}
            hideProgressBar
         />

      </div>
   );
}

export default ToastMessageCustom;