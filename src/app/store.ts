import { configureStore } from "@reduxjs/toolkit";
import cc from './features/counter/counterSlice';
import theme from './features/theme/themeSlice';

export const store = configureStore({
    reducer: {
    counter: cc ,
    theme: theme      
    }
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch