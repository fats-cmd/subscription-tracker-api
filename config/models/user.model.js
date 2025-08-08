import mongoose from "mongoose";
// import { type } from "os";

const userSchema = new mongoose.Schema( {
    name: { 
        type: String,
        required: [true, "User Name is required"],
        trim: true,
        minLength: 2,
        maxLength: 50,
    },
    email: {
        type: String,
        required: [true, " User Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        minLength: 5,
        maxLength: 255,
        match: [/\S+@\.\S+/, "please fill in a valid  Email"]
    },
    password: {
        type: String,
        required: [true,  "User Password is required"],
        minLength: 6
    }
} , {timestamps: true})

const User = mongoose.model("User", userSchema)

export default userSchema