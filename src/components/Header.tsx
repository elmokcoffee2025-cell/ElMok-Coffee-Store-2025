// src/components/Header.tsx
'use client'; 
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faUser, faSignOutAlt, faHeart } from '@fortawesome/free-solid-svg-icons';
import { useStore } from '@/context/StoreContext'; // سياق السلة والمفضلة
import { logout, auth } from '@/utils/firebaseService'; // خدمات Firebase
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

const Header = () => {
    const { getCartCount, wishlist } = useStore();
    const [user, setUser] = useState<FirebaseUser | null>(null);

    // مراقبة حالة المصادقة
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    // تحديد اسم المستخدم
    const userName = user?.displayName || user?.email?.split('@')[0] || 'المستخدم';

    return (
        <header className="header" style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '1rem 5%', 
            backgroundColor: 'var(--primary-color)',
            borderBottom: '1px solid #444',
            position: 'sticky', 
            top: 0, 
            zIndex: 100 
        }}>
            
            {/* 1. اللوجو (تم تكبيره) */}
            <div className="logo" style={{ flexBasis: '20%' }}>
                <Link href="/"> 
                   <Image src="/media/logo.png" alt="شعار EL-MOK" width={65} height={65} priority />
                </Link>
            </div>

            {/* 2. قائمة التنقل (سيتم توسيطها عبر CSS) */}
            <nav className="nav-menu" style={{ flexGrow: 1, textAlign: 'center' }}>
                <ul style={{ 
                    listStyle: 'none', 
                    padding: 0, 
                    margin: 0, 
                    display: 'flex', 
                    justifyContent: 'center', 
                    gap: '2.5rem' 
                }}>
                    <li><Link href="/" className="nav-link">الرئيسية</Link></li>
                    <li><Link href="/#products" className="nav-link">المنتجات</Link></li>
                    <li><Link href="/subscriptions" className="nav-link">الاشتراكات</Link></li>
                    <li><Link href="/about" className="nav-link">عنّا</Link></li>
                </ul>
            </nav>

            {/* 3. الإجراءات (يمين الشاشة) */}
            <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexBasis: '20%', justifyContent: 'flex-end' }}>
                
                {/* زر المفضلة */}
                <Link href="/wishlist" className="action-btn" style={{ position: 'relative' }}>
                    <FontAwesomeIcon icon={faHeart} />
                    {wishlist.length > 0 && (
                         <span className="count-badge" style={{ position: 'absolute', top: '-10px', right: '-10px', backgroundColor: 'red', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.7rem' }}>
                            {wishlist.length}
                         </span>
                    )}
                </Link>
                
                {/* زر السلة */}
                <Link href="/cart" className="cart-icon" style={{ position: 'relative' }}>
                    <FontAwesomeIcon icon={faShoppingCart} />
                    {getCartCount() > 0 && (
                        <span className="count-badge" style={{ position: 'absolute', top: '-10px', right: '-10px', backgroundColor: 'var(--accent-color)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.7rem' }}>
                            {getCartCount()}
                        </span>
                    )}
                </Link>

                {/* زر المستخدم / تسجيل الخروج */}
                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: 'white', fontSize: '0.9rem' }}>مرحباً، {userName}</span>
                        <button onClick={logout} className="action-btn" style={{ background: 'none', border: 'none', color: 'var(--accent-color)', cursor: 'pointer', padding: '0.5rem' }}>
                             <FontAwesomeIcon icon={faSignOutAlt} />
                        </button>
                    </div>
                ) : (
                    <Link href="/login" className="action-btn" style={{ whiteSpace: 'nowrap' }}>
                        <FontAwesomeIcon icon={faUser} style={{ marginLeft: '8px' }} />
                        تسجيل الدخول
                    </Link>
                )}

            </div>
        </header>
    );
};

export default Header;