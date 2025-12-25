import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name:'movies',
    initialState:{
        items:[],
        allItems:[],
        allYears:[],
        loading:false,
        keyword:'',
        year : '',
        page:1,
        selectedMovie:null,
        totalResults:0,

    },

    reducers:{
        setLoading:(state)=>{
            state.loading=true
        },

        setMovies:(state,action)=>{
            state.items = action.payload.items || [],
            //state.allItems = action.payload.items || [],
            state.allItems = [...state.allItems, ...(action.payload.items || [])],
            state.totalResults = action.payload.totalResults,
            state.loading = false
            state.allYears = [...new Set(state.allItems.map(movie => movie.Year))];

        },

        setSelectedMovie:(state,action)=>{
            state.selectedMovie = action.payload
            state.loading =  false;
        },

        setKeyword:(state,action)=>{
            const keyword = action.payload.toLowerCase()
            state.keyword = keyword
            // If you want to filter locally:
            console.log(keyword);
            if(keyword == " "){
                state.items = state.allItems;
            }else{
                state.items = state.allItems.filter((item) =>item.Title.toLowerCase().includes(keyword));
            }
        },

        setYear:(state,action)=>{
            const year = action.payload
            state.year = year
            if (year === "") {
                state.items = state.allItems;
            } else {
                state.items = state.allItems.filter((item) => item.Year === year);
            }
        },

        setPage: (state, action) => {
        state.page = action.payload;
        },
        //state.items = state.items.filter(item => item.title.toLowerCase().include(keyword))

    },
}); 

export const{setLoading,setMovies,setKeyword,setYear,setPage,setSelectedMovie} = movieSlice.actions
export default movieSlice.reducer