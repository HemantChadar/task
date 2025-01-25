import { applyMiddleware, createStore } from "redux";
import root from "./main";
import { thunk } from "redux-thunk";


const store = createStore(root, applyMiddleware(thunk));

export default store