import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

// export const counterSlice=createSlice({
//     name:"counter",
//     initialState:10,
//     reducers:{
//         increaseBy1:(state)=>state+1,
//         increaseBy10:(state)=>state+10,
//         decreaseBy1:(state)=>state-1,
//         decreaseBy10:(state)=>state-10,
//         increaseByValue:(state,action)=>state+=action.payload
//     }
// })

// export const {increaseBy1,increaseBy10,decreaseBy1,decreaseBy10,increaseByValue}=counterSlice.actions
// export default counterSlice.reducer;

export const counterSlice=createSlice({
    reducers:{
        increaseBy1:(state)=>state+1,
        increaseBy10:(state)=>state+10,
        decreaseBy1:(state)=>state-1,
        decreaseBy10:(state)=>state-10,
        increaseByValue:(state,action)=>state+=action.payload
    }
})

export const {increaseBy1,increaseBy10,increaseByValue,decreaseBy1,decreaseBy10}=counterSlice.actions
export default counterSlice.reducer;