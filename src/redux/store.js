import { legacy_createStore as createStore, applyMiddleware, compose } from "redux";
import { thunk } from "redux-thunk"; 
import { quoteReducer } from "./reducers";

// Enable Redux DevTools if available
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  quoteReducer,
  composeEnhancers(applyMiddleware(thunk))
);
