import { combineReducers } from "redux";
import amaountreducer from "./amaountreducer";
import cartreducer from "./cartItemreducer";



const reducers = combineReducers({
    amount: amaountreducer,
    cartamount: cartreducer
    
    }
)
export default reducers

