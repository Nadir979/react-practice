import { createSlice } from "@reduxjs/toolkit";


const initialState = {
   value: 0,

}


const counterSlice = createSlice({
   name: 'counter',
   initialState,
   reducers: {
      //eslint-disable-next-line
      increment: (state, action) => {
         state.value += 1
      },
      //eslint-disable-next-line
      decrement: (state, action) =>{
         state.value -= 1
      },
      changeByValue: (state, action) => {
         console.log(action)
         state.value = action.payload
      }
   }
})

export const {increment, decrement, changeByValue} = counterSlice.actions

export default counterSlice.reducer;