import mongoose, { mongo, ObjectId } from "mongoose";
import { User } from "./user.entity";
import { removeFields } from "../../utils/object";
import { schemaToJsonDefOption } from "../../services/mongoose.service";
import { Role } from './user.entity'


const userSchman = new mongoose.Schema({
    id:String,
    name: String,
    email: {type: String,unique:true}, 
    password: {
        type: String,
        validate: {
            validator: function (passwordValue: string) {
                return passwordValue.length >= 6;
            },
            message: "is shorter than the minimum allowed length (6)"
        },
        select:false,
    },
    role: {
        type: String,
        enum: Object.values(Role),
        required: true,
        default: Role.STUDENT
},
    avatar: { type: String, default: null }
}, {
    timestamps: true,
    versionKey: false,
    toJSON:schemaToJsonDefOption
}
);

export const UserModel = mongoose.model<User>('User',userSchman)