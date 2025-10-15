// src/app/wishlist/page.tsx
'use client'; 
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useStore } from '@/context/StoreContext';
import products from '@/data/products';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faShoppingCart, faTrash } from '@fortawesome/free-solid-svg-icons';

const WishlistPage = () => {
    const { wishlist, toggleWishlist } = useStore();
    
    // جلب بيانات المنتجات المفضلة من قائمة الـ IDs
    const favoriteProducts = products.filter(p => wishlist.includes(p.id));

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <main style={{ flexGrow: 1, padding: '5rem 5% 3rem', textAlign: 'right' }}>
                
                <h1 style={{ color: 'var(--accent-color)', fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>
                    <FontAwesomeIcon icon={faHeart} style={{ marginLeft: '15px' }} />
                    قائمة المفضلة ({favoriteProducts.length})
                </h1>

                {favoriteProducts.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '5rem', backgroundColor: 'var(--card-bg-color)', borderRadius: '10px' }}>
                        <h2 style={{ color: 'white' }}>قائمة المفضلة لديك فارغة.</h2>
                        <p style={{ color: '#ccc', marginTop: '1rem' }}>اضغط على أيقونة القلب على المنتجات التي تعجبك لحفظها هنا!</p>
                        <Link href="/" className="cta-button" style={{ marginTop: '2rem' }}>
                            تصفح المنتجات
                        </Link>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {favoriteProducts.map(product => (
                            <div key={product.id} style={{ 
                                backgroundColor: 'var(--card-bg-color)', 
                                padding: '1.5rem', 
                                borderRadius: '8px',
                                textAlign: 'center'
                            }}>
                                <Link href={`/product/${product.id}`} style={{ display: 'block' }}>
                                    <Image 
                                        src={product.image} 
                                        alt={product.name} 
                                        width={250} 
                                        height={200} 
                                        style={{ borderRadius: '5px', marginBottom: '1rem', objectFit: 'cover' }}
                                        unoptimized={true}
                                    />
                                    <h3 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>{product.name}</h3>
                                </Link>

                                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '1rem' }}>
                                    <Link 
                                        href={`/product/${product.id}`}
                                        className="cta-button secondary" 
                                        style={{ flexGrow: 1, padding: '0.75rem' }}
                                    >
                                        <FontAwesomeIcon icon={faShoppingCart} style={{ marginLeft: '8px' }} />
                                        أضف للسلة
                                    </Link>
                                    
                                    <button 
                                        onClick={() => toggleWishlist(product.id)}
                                        style={{ 
                                            background: 'red', 
                                            border: 'none', 
                                            color: 'white', 
                                            padding: '0.75rem 1rem', 
                                            borderRadius: '5px', 
                                            flexShrink: 0 
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faTrash} /> إزالة
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </main>
            <Footer />
        </div>
    );
};

export default WishlistPage;