import React, { useState, useEffect, useContext, createContext } from 'react';
import { api } from '../Utils/api';

const OrderContext = createContext();

export const OrderContextProvider = ({children}) => {
    const [cartList, setCartList] = useState({});

    const handleAddCart = async (id) => {
        try{
            let resp = await api.post("/courses/cart-add/" + id, {}, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            handleGetCart();
        } catch(error){
            console.log(error);
        }
    }

    const handleGetCart = async () => {
        try{
            let resp = await api.get("/courses/get-cart", {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            const { items } = resp?.data;
            let result = {};

            for(var obj of items){
                result[obj?.courses] = (result[obj?.courses] || 0) + 1;
            }
            console.log(result);
            setCartList(result);
        } catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        if(Object.entries(cartList)?.length === 0 ){
            handleGetCart();
        }
    },[cartList])

    const data = {
        handleGetCart, handleAddCart, cartList
    }

    return(<OrderContext.Provider value={data}>
        {children}
    </OrderContext.Provider>)
}

export const useOrderContextHook = () => useContext(OrderContext);