// src/app/cart/page.tsx
'use client'; 
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useStore } from '@/context/StoreContext'; // استيراد سياق السلة
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faTrash, faMinus, faPlus, faCreditCard } from '@fortawesome/free-solid-svg-icons';

// دالة لتنسيق السعر بالجنيه المصري
const formatPrice = (price: number): string => {
    const formattedPrice = new Intl.NumberFormat('ar-EG', {
        style: 'currency',
        currency: 'EGP',
        minimumFractionDigits: 0
    }).format(price).replace('EGP', 'جنيه');
    return formattedPrice.replace(/\s/g, '');
};

const CartPage = () => {
    const { cart, getCartTotal, removeItemFromCart, updateItemQuantity, getCartCount } = useStore();
    const total = getCartTotal();

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <main style={{ flexGrow: 1, padding: '5rem 5% 3rem', textAlign: 'right' }}>
                
                <h1 style={{ color: 'var(--accent-color)', fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>
                    <FontAwesomeIcon icon={faShoppingCart} style={{ marginLeft: '15px' }} />
                    سلة المشتريات ({getCartCount()})
                </h1>

                {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '5rem', backgroundColor: 'var(--card-bg-color)', borderRadius: '10px' }}>
                        <h2 style={{ color: 'white' }}>سلتك فارغة حالياً.</h2>
                        <p style={{ color: '#ccc', marginTop: '1rem' }}>ابدأ بتصفح منتجاتنا المميزة لإضافة قهوتك المفضلة.</p>
                        <Link href="/" className="cta-button" style={{ marginTop: '2rem' }}>
                            العودة للصفحة الرئيسية
                        </Link>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        
                        {/* عمود المنتجات */}
                        <div style={{ flex: '1 1 60%', minWidth: '350px' }}>
                            {cart.map(item => (
                                <div key={item.id} style={{ 
                                    display: 'flex', 
                                    backgroundColor: 'var(--card-bg-color)', 
                                    padding: '1.5rem', 
                                    marginBottom: '1rem', 
                                    borderRadius: '8px',
                                    alignItems: 'center'
                                }}>
                                    <Image 
                                        src={item.product.image} 
                                        alt={item.product.name} 
                                        width={80} 
                                        height={80} 
                                        style={{ borderRadius: '5px', marginLeft: '1.5rem' }}
                                        unoptimized={true}
                                    />
                                    
                                    <div style={{ flexGrow: 1 }}>
                                        <Link href={`/product/${item.product.id}`}>
                                            <h3 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>{item.product.name}</h3>
                                        </Link>
                                        <p style={{ color: '#ccc', fontSize: '0.9rem' }}>الوزن: {item.weight.label}</p>
                                        <p style={{ color: 'white', marginTop: '0.5rem' }}>السعر: {formatPrice(item.weight.discountPrice ?? item.weight.price)}</p>
                                    </div>
                                    
                                    {/* التحكم بالكمية */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '1.5rem' }}>
                                        <button 
                                            onClick={() => updateItemQuantity(item.id, item.quantity - 1)} 
                                            style={{ background: 'var(--primary-color)', border: '1px solid #777', color: 'white', padding: '0.5rem', borderRadius: '50%' }}
                                        >
                                            <FontAwesomeIcon icon={faMinus} />
                                        </button>
                                        <span style={{ color: 'white' }}>{item.quantity}</span>
                                        <button 
                                            onClick={() => updateItemQuantity(item.id, item.quantity + 1)} 
                                            style={{ background: 'var(--primary-color)', border: '1px solid #777', color: 'white', padding: '0.5rem', borderRadius: '50%' }}
                                        >
                                            <FontAwesomeIcon icon={faPlus} />
                                        </button>
                                    </div>

                                    {/* زر الحذف */}
                                    <button 
                                        onClick={() => removeItemFromCart(item.id)}
                                        style={{ background: 'red', border: 'none', color: 'white', padding: '0.75rem', borderRadius: '5px', marginLeft: '1rem' }}
                                    >
                                        <FontAwesomeIcon icon={faTrash} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* عمود ملخص الطلب */}
                        <div style={{ flex: '1 1 30%', minWidth: '300px', backgroundColor: 'var(--card-bg-color)', padding: '1.5rem', borderRadius: '10px', height: 'fit-content' }}>
                            <h2 style={{ color: 'var(--accent-color)', borderBottom: '1px solid #444', paddingBottom: '1rem', marginBottom: '1rem' }}>ملخص الطلب</h2>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'white' }}>
                                <span>الإجمالي (قبل الشحن):</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'white' }}>
                                <span>الشحن:</span>
                                <span>يُحسب عند الدفع</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.5rem', borderTop: '2px solid var(--accent-color)', paddingTop: '1rem', color: 'var(--accent-color)' }}>
                                <span>المجموع الكلي:</span>
                                <span>{formatPrice(total)}</span>
                            </div>

                            <Link href="/checkout" className="cta-button" style={{ width: '100%', marginTop: '2rem', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <FontAwesomeIcon icon={faCreditCard} style={{ marginLeft: '10px' }} />
                                اتمام عملية الدفع
                            </Link>
                        </div>
                    </div>
                )}

            </main>
            <Footer />
        </div>
    );
};

export default CartPage;