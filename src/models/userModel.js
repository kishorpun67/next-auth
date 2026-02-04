import mongoose  from 'mongoose'

const userSchema = new mongoose.Schema({

    username: {
        type :String,
        required : [true, 'Pleaes provde a username'],
        unique: true

    },
    email:{
        type: String,
        required : [true, 'Pleaes provde a email'],
        unique: true
    },
    password:{
        type: String,
        required : [true, 'Pleaes provde a email'],
    },
    isVerified: {
        type: Boolean,
        default: false,
    }
    ,
    isAdmin: {
        type: Boolean,
        default: false,
    },
    forgotPasswordToken :String,
    forgotPasswordTokenExpiry : Date,
    verifyToken : String,
    verifyTokenExpiry: Date
})



// The FIX: Use "mongoose.models.User" to check for existing model first
const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;
