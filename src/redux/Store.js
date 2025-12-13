import { createStore } from "redux";
import MyReducer from "./Reducer";

const store = createStore(
  // 1st arg: Reducers
  MyReducer,
  // 2nd arg: Enhancers/Middleware
  {}
)

export default store;