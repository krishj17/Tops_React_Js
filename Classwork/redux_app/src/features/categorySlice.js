import { createSlice } from "@reduxjs/toolkit";


const CategorySlice = createSlice({
    name: "category",
    initialState: {
        singleCategory: {id: null, name: null},
        categoryArray: [],
        categoryLoader: false,
        categoryMessage: null,
        categoryError: null
    },
    reducers: {},
    extraReducers: {}
})

export default CategorySlice