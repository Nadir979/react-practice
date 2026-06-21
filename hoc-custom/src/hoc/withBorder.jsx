export const withBorder = (Component) => {
   return () => {
      return (
         <div className="border-2 border-black mb-4">
            <Component />
         </div>
      )
   }
}