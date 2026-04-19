import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    _id: ObjectId,
    chatId: ObjectId,
    senderId: ObjectId,
    text: String,
    type: "text" | "image" | "video",
    seenBy: [ObjectId],
    createdAt: Date
})

const messageModel = mongoose.model("messageSchema", messageModel);
export default messageModel