import { configureStore } from "@reduxjs/toolkit";
import UsersSlice from "../users/UsersSlice";

export const store = configureStore({
    reducer: {
        users : UsersSlice
    }
});