import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    _id: ObjectId,
    participants: [ObjectId],
    isGroup: Boolean,
    groupName: String,
    lastMessage: ObjectId,
    updatedAt: Date
});

const chatModel = mongoose.model("chatSchema", chatModel);
export default chatModel;