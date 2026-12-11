import React from 'react'
import { useContext,createContext,useState } from 'react'

const authContext = createContext(null);
const AuthContext = ({children}) => 
{
    const [accessToken,setAccessToken] = useState(null);
    console.log(accessToken);
    
    return (
        <authContext.Provider value={{accessToken,setAccessToken}}>
            {children}
        </authContext.Provider>
    )
}
export const useAuth = ()=> useContext(authContext);
export default AuthContext

