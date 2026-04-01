import {applyMiddleware, createStore, AnyAction} from 'redux';
import {thunk, ThunkMiddleware} from 'redux-thunk';
import {appReducer, AppState} from './reducers/appReducer';

const thunkMiddleware: ThunkMiddleware<AppState, AnyAction> = thunk;

export const store = createStore(appReducer, applyMiddleware(thunkMiddleware));

export type RootState = AppState;
