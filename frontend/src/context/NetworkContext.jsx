import React from 'react'
import { useContext,createContext,useRef,useMemo } from 'react'
import axios from 'axios'
import {useAuth} from './AuthContext';


const refreshClient = axios.create({
    baseURL : import.meta.env.VITE_API_URL,
    withCredentials:true
});

const networkContext = createContext(null);

const NetworkContext = ({children}) => {
    const {accessToken,setAccessToken} = useAuth();
    const refreshPromiseRef = useRef(null);
    const tokenRef = useRef(accessToken);
    tokenRef.current = accessToken;

    const client = useMemo(() => {
            const instance = axios.create({
            baseURL : import.meta.env.VITE_API_URL,
            withCredentials:true
        });

        instance.interceptors.request.use((config) => {
            if (tokenRef.current)
            {
                config.headers.set('Authorization',`Bearer ${tokenRef.current}`);
            }
            return config;
        });

        instance.interceptors.response.use((response) => response, async(error) =>  {
            const ogRequest = error.config;
            if (!ogRequest || error.response?.status !== 401)
            {
                throw error
            }
            if (
                ogRequest._retry ||
                ogRequest.url?.includes('/profile/auth/login') ||
                ogRequest.url?.includes('/profile/auth/refresh')
                ) 
            {
                throw error;
            }
            ogRequest._retry = true;
            const newToken = await getNewAccessToken();
            ogRequest.headers.set('Authorization',`Bearer ${tokenRef.current}`);
            return instance(ogRequest);
        })

        const getNewAccessToken = () =>
        {
            if (!refreshPromiseRef.current)
            {
                refreshPromiseRef.current = refreshClient.post("/profile/auth/refresh")
                .then((res) =>
                {
                    const newAccessToken = res.data.accessToken;
                    tokenRef.current = newAccessToken;
                    setAccessToken(newAccessToken);
                    return newAccessToken;
                })
                .catch((error) => {
                    tokenRef.current = null;
                    setAccessToken(null);
                    throw error;
                })
                .finally(() => {
                    refreshPromiseRef.current = null;
                });
            }
            return refreshPromiseRef.current;
        }
        return instance;
    },[setAccessToken])

    return (
        <networkContext.Provider value={client}>
            {children}
        </networkContext.Provider>
    )
}
export const useNetwork = () => useContext(networkContext);
export default NetworkContext
