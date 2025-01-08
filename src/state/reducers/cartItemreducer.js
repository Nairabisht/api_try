const cartreducer = (state=0, action) => {
    if (action.type=='add'){
         return state + action.payload 
    }
    else if(action.type=='less'){
        return state - action.payload
    }
    else{
        return state;
    }
    }
    export default cartreducer