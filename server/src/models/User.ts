 import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcrypt";

export interface IUser extends Document {
    userId: string;
    userName: string;
    password: string;
    email: string;
    phone: string;
    address: string;
    avatar: string;
    role: "guest" | "learner" | "admin";
    isVerified: boolean;
    isAdmin: boolean;
    createdAt: Date;
    description: string;
    isDeleted: boolean;
    vocabProcess: string;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
    userId: { type: String, required: false, unique: true },
    userName: { type: String, required: true, minlength: 2, maxlength: 50 },
    password: { type: String, required: true, select: false, minlength: 2, maxlength: 50 },
    email: { type: String, required: true, unique: true, minlength: 5, maxlength: 50 },
    phone: { type: String, required: true, minlength: 8, maxlength: 50 },
    address: { type: String, required: true, minlength: 10, maxlength: 100 },
    avatar: { type: String, required: false },
    role: { type: String, enum: ["guest", "learner", "admin"], default: "guest" },
    isVerified: { type: Boolean, default: false },
    isAdmin: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    isDeleted: { type: Boolean, default: false },
    description: { type: String, required: false, maxlength: 100 },
    vocabProcess: { type: String, required: false, default: "" }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error: any) {
        next(error);
    }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model<IUser>('User', userSchema);