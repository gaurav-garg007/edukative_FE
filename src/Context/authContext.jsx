import React, { useContext, createContext, useState, useEffect } from 'react';
import { api } from '../Utils/api';
import { useNavigate } from 'react-router';

const AuthContext = createContext();

export const AuthContectProvider = ({ children }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    const handleLogin = async (type="", data) => {
        if(!type) return;
        try{
            let reponse = await api.post(`/users/${type}`, data);
            if(type === "login"){
                navigate('/dashboard');
                localStorage.setItem("token", reponse.data.token);
            }
            handleGetUser();
        } catch(error){
            console.error("Login failed:", error);
        }
    }

    const handleGetUser = async () =>{
        try{
            let response = await api.get("/users/profile", {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            setUser(response.data.user);
        } catch(error){
            console.log("error: ", error);
        }
    }

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem("token");
        navigate('/');
    }

    useEffect(()=>{
        handleGetUser()
    },[])

    const data = {
        user,
        setUser,
        handleLogin,
        handleLogout
    };

    return (<AuthContext.Provider value={data}>
        {children}
    </AuthContext.Provider>)
}

const useAuthContext = () => useContext(AuthContext);

export default useAuthContext;