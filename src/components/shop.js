import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { bindActionCreators } from 'redux';
import { actionCreators } from '@/state/index';



const Shop = () => {
  const dispatch = useDispatch();
  const balance= useSelector(state => state.amount);
  const {depositMoney,withdrawMoney} = bindActionCreators(actionCreators, dispatch);
  return (
    // <div className="text-center mt-20">
    //   <button className="btn btn-primary mx-2" onClick={ () => dispatch (actionCreators.withdrawMoney(100))}>
    //     -
    //   </button>
    //   <span className="mx-4">Update Balance</span>
    //   <button  className="btn btn-primary mx-2"onClick={ () => dispatch (actionCreators.depositMoney(100))}>
    //     +
    //   </button>
    // </div>
    <div className="text-center mt-20">
      <button className="btn btn-primary md-block bg-blue-400 rounded-full px-2" onClick={ () => (withdrawMoney(100))}>
        -
      </button>
      <span className="mx-4 text-white">Update Balance :{balance}</span>
      <button  className="btn btn-primary md-block bg-blue-400 rounded-full px-2"onClick={ () => (depositMoney(100))}>
        +
      </button>
    </div>
  );
};

export default Shop;
