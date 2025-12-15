import { configureStore } from '@reduxjs/toolkit';
import getReducer from './ReduxPracticleTodo/TodoSlicer';

export const store1 = configureStore({
    reducer:{
        todoReducer : getReducer
    }
})