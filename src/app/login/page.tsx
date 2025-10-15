// src/app/login/page.tsx
'use client'; 
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faLock, faUser, faChevronRight } from '@fortawesome/free-solid-svg-icons';

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true); // لتبديل الحالة بين تسجيل الدخول وإنشاء حساب

    const toggleMode = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsLogin(!isLogin);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // هنا يتم إضافة منطق التحقق من البيانات وحفظها (Mock)
        if (!isLogin) {
            alert("تم إنشاء الحساب بنجاح. سيتم تحويلك إلى صفحة تسجيل الدخول.");
            setIsLogin(true); // التحويل لصفحة تسجيل الدخول بعد الإنشاء
        } else {
            alert("تم تسجيل الدخول بنجاح. مرحباً بعودتك!");
            // يمكن إضافة منطق التحويل لصفحة المستخدم
        }
    };
    
    // تصميم الخانات
    const InputField = ({ icon, type, placeholder }: { icon: any, type: string, placeholder: string }) => (
        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--primary-color)', borderRadius: '5px', padding: '0.8rem 1rem', marginBottom: '1rem' }}>
            <FontAwesomeIcon icon={icon} style={{ color: 'var(--accent-color)', marginLeft: '1rem' }} />
            <input
                type={type}
                placeholder={placeholder}
                required
                style={{ flexGrow: 1, border: 'none', outline: 'none', backgroundColor: 'transparent', color: 'white', fontSize: '1rem' }}
            />
        </div>
    );

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-dark)' }}>
            <Header />
            <main style={{ flexGrow: 1, padding: '4rem 5%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                
                <div style={{ 
                    backgroundColor: 'var(--card-bg-color)', 
                    padding: '3rem 4rem', 
                    borderRadius: '10px', 
                    maxWidth: '450px',
                    width: '100%',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
                }}>
                    <h1 style={{ color: 'var(--accent-color)', fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
                        {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
                    </h1>

                    <form onSubmit={handleSubmit}>
                        
                        {!isLogin && (
                            <InputField icon={faUser} type="text" placeholder="الاسم الكامل" />
                        )}

                        <InputField icon={faEnvelope} type="email" placeholder="البريد الإلكتروني" />
                        
                        <InputField icon={faLock} type="password" placeholder="كلمة المرور" />

                        {!isLogin && (
                            <InputField icon={faLock} type="password" placeholder="تأكيد كلمة المرور" />
                        )}
                        
                        {/* زر الإرسال */}
                        <button type="submit" className="cta-button" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
                            {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب'}
                        </button>
                    </form>

                    {/* فاصل أو خيار التسجيل الاجتماعي */}
                    <div style={{ textAlign: 'center', margin: '1.5rem 0', color: '#aaa' }}>
                        أو
                    </div>
                    
                    {/* زر التسجيل بحساب جوجل (Mock) */}
                    <button className="cta-button secondary" style={{ 
                        width: '100%', 
                        padding: '1rem', 
                        backgroundColor: 'white', 
                        color: '#4285F4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1rem',
                        border: '1px solid #ddd'
                    }}>
                        <FontAwesomeIcon icon={faGoogle} style={{ marginLeft: '10px', color: 'red' }} />
                        التسجيل باستخدام جوجل
                    </button>
                    
                    {/* زر التبديل بين تسجيل الدخول وإنشاء حساب */}
                    <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.95rem' }}>
                        {isLogin ? 'ليس لديك حساب؟ ' : 'لديك حساب بالفعل؟ '}
                        <a href="#" onClick={toggleMode} style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>
                            {isLogin ? 'إنشاء حساب' : 'تسجيل الدخول'}
                            <FontAwesomeIcon icon={faChevronRight} style={{ marginRight: '5px', fontSize: '0.8rem' }} />
                        </a>
                    </p>

                </div>
            </main>
            <Footer />
        </div>
    );
};

export default LoginPage;