import app from "./firebase.js";
import { createUserWithEmailAndPassword, sendEmailVerification, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from "firebase/auth"; 
import { getAuth } from "firebase/auth";

const auth = getAuth(app);

export const registerUser = async (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
};

export const sendverificationEmail = async () => {
    if (auth.currentUser) {
        return sendEmailVerification(auth.currentUser);
    };
};  
export const isemailverified = () => {
    return auth.currentUser ? auth.currentUser.emailVerified : false;
};  
export const loginUser = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
};

export const sendresetpasswordemail = async (email) => {
    return sendPasswordResetEmail(auth, email);
};
export const logoutUser = async () => {
    return signOut(auth);
};
