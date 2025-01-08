export const depositMoney = (amount) => {
    return(dispatch) => {
        dispatch ({
            type:'deposit',
            payload: amount
        })
    }

}
export const withdrawMoney = (amount) => {
    return(dispatch) => {
        dispatch ({
            type:'withdraw',
            payload: amount
        })
    }
}
 export const AddtoCart =(cartamount)=>{
    return(dispatch) => {
        dispatch ({
            type:'add',
            payload: cartamount
        })
    } 
 }
 export const LesstoCart =(cartamount)=>{
    return(dispatch) => {
        dispatch ({
            type:'less',
            payload: cartamount
        })
    } 
 }