import {jwtVerify} from "jose";
import User from "../models/user.js";

const JWT_ACCESS = new TextEncoder().encode(process.env.JWT_ACCESS)

const authentication = async (req,res,next) => 
{
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer '))
    {
        const accessToken = req.headers.authorization.split(' ')[1];
        try
        {
            const {payload} = await jwtVerify(accessToken,JWT_ACCESS,{
                algorithms : ['HS256']
            });
            
            const user = await User.findById({
                _id : payload.sub
            }).select('-password');
            
            if (!user)
            {
                return res.status(401).json({status:'User not found'});    
            }
            req.user = user;
        }
        catch
        {
            return res.status(401).json({status:'Invalid access token'});
        }

        return next();
    }
    res.status(401).json({status:'User not authorized'});
}

export default authentication