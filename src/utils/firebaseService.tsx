// src/utils/firebaseService.ts

import { initializeApp } from "firebase/app";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut,
    GoogleAuthProvider,
    signInWithPopup,
    onAuthStateChanged,
    // تم حذف استيراد "User" من هنا لأنه لم يعد مصدراً كقيمة
} from "firebase/auth";

// ** الحل: استيراد النوع (Type) "User" بشكل منفصل وصحيح **
import type { User as FirebaseUser } from "firebase/auth"; 

// إعدادات Firebase (يتم سحبها من .env.local)
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// تهيئة Firebase
let app;
if (typeof window !== 'undefined' && !app) {
    app = initializeApp(firebaseConfig);
}

export const auth = app ? getAuth(app) : undefined;
const googleProvider = new GoogleAuthProvider();

// 1. إنشاء حساب جديد (Registration)
export const registerWithEmail = async (email: string, password: string) => {
    if (!auth) return { success: false, message: "خدمة المصادقة غير متاحة." };
    try {
        await createUserWithEmailAndPassword(auth, email, password);
        return { success: true, message: "تم إنشاء الحساب بنجاح!" };
    } catch (error: any) {
        let message = "فشل إنشاء الحساب.";
        if (error.code === 'auth/email-already-in-use') {
            message = "البريد الإلكتروني مسجل بالفعل. يرجى تسجيل الدخول.";
        } else if (error.code === 'auth/weak-password') {
             message = "كلمة المرور ضعيفة. يجب أن تكون 6 أحرف على الأقل.";
        } else if (error.code === 'auth/invalid-email') {
             message = "صيغة البريد الإلكتروني غير صحيحة.";
        }
        return { success: false, message: message };
    }
};

// 2. تسجيل الدخول (Login)
export const loginWithEmail = async (email: string, password: string) => {
    if (!auth) return { success: false, message: "خدمة المصادقة غير متاحة." };
    try {
        await signInWithEmailAndPassword(auth, email, password);
        return { success: true, message: "تم تسجيل الدخول بنجاح. مرحباً بعودتك!" };
    } catch (error: any) {
        let message = "فشل تسجيل الدخول. تأكد من البريد وكلمة المرور.";
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
            message = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
        }
        return { success: false, message: message };
    }
};

// 3. تسجيل الدخول عبر جوجل
export const loginWithGoogle = async () => {
    if (!auth) return { success: false, message: "خدمة المصادقة غير متاحة." };
    try {
        await signInWithPopup(auth, googleProvider);
        return { success: true, message: "تم التسجيل/الدخول باستخدام جوجل بنجاح!" };
    } catch (error: any) {
        let message = "فشل تسجيل الدخول عبر جوجل.";
        if (error.code === 'auth/popup-closed-by-user') {
             message = "تم إغلاق نافذة التسجيل قبل الانتهاء.";
        }
        return { success: false, message: message };
    }
};

// 4. تسجيل الخروج
export const logout = async () => {
    if (auth) {
        await signOut(auth);
    }
};

// تصدير مراقب الحالة والنوع (Type)
export { onAuthStateChanged, FirebaseUser };