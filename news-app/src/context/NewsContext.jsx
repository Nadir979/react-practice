import { createContext, useContext, useState } from "react";
import axiosInstance from "../config/axios";

//eslint-disable-next-line
export const NewsContext = createContext();


export const NewsContextProvider = ({ children }) => {

   const [news, setNews] = useState([]);
   const [loading, setLoading] = useState(false);


   const fetchNews = async (url='/everything?q=india') => {

      setLoading(true);

      try {
         const response = await axiosInstance.get(`${url}&apiKey=${import.meta.env.VITE_API_KEY}`)
         setLoading(false);
         return response.data;
      }
      catch (err) {
         console.error(err)
         setLoading(false);
      }

   }

   const value = { news, setNews, fetchNews, loading }

   return (
      <NewsContext.Provider value={value}>
         {children}
      </NewsContext.Provider>
   )
}

//eslint-disable-next-line
export const useNewsContext = () => {
   return useContext(NewsContext);
}


// export { NewsContextProvider, useNewsContext }