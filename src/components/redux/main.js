import { combineReducers } from "redux";
import { mainReducer } from "./reducer";

const root = combineReducers({
    mainReducer
})

export default root;