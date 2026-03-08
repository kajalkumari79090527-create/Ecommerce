import usermodles from '../models/user_models.js'
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js'








const register = asyncHandler(async(resizeBy,res)=>{
    const {name,email ,username,password}=req.body;

    if(!name && !email && !password && !username){
        return new ApiError(400,"please fill all field")
    }
    const existedUser= await UserModles.findone({
    $or : [{email},{username}]
    })

    if(existedUser){
        return new ApiError(401,"user is already exit")
    }
    const user = await usermodles.create({
        name:name,
        email:email,
        username:username,
        password
    })

    // const createdUser = await User.findById(user._id).select("-password -refreshToken")

    //     if (!createdUser) {
    //         throw new ApiError(500, "Something went wrong registering user")
    //     }

    if(!user){
        return new ApiError(500,"user register is failed")
    }
    return res.status(201).json(
        new ApiResponse(201,"user register is successfully")
    )
})
export {
    register,
}