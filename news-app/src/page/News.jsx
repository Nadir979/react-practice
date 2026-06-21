import React, { useEffect } from 'react'
import Wrapper from '../components/Wrapper'
import NewsCard from '../components/NewsCard'
import { useNewsContext } from '../context/NewsContext'
import Loader from '../components/Loader'


const News = ({ className }) => {

   const { news, setNews, fetchNews, loading } = useNewsContext();
   

   // load data on initial render
   useEffect(() => {
      (async () => {
         const data = await fetchNews()
         setNews(data.articles)
      })()
   }, [])

   if(loading) return <Loader className={'m-auto'}/>

   return (
      <Wrapper>
         <div className={`grid grid-cols-4 gap-6 ${className}`}>
         {news.map((newsDetails, index)=>{
            if(!newsDetails.urlToImage) return null;
            return(
            <NewsCard key={index} details={newsDetails} />

            )
         })}
            
         </div>
      </Wrapper>
   )
}

export default News