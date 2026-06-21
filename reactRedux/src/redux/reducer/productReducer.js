
const initialState = {
   products: [],
   count: [],
}



export const productReducer = (state = initialState, action) => {
   if(action.type === 'ADD_TO_PRODUCT'){
      // console.log("Add to product reducer: ", action.payload)
      return {
         products: [...state.products, action.payload]
      }
   }
   if(action.type === 'INCREMENT'){
      // console.log('increment', state.count)
      return{
         ...state,
         count: state.count + 1,
      }
   }
   else return state 
}