import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    _id: ObjectId,
    name: String,
    email: String,
    password: String,
    profilePic: String,
    isOnline: Boolean,
    lastSeen: Date,
    createdAt: Date
});

const User = mongoose.model("User", userSchema);
export default User;