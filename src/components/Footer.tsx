// src/components/Footer.tsx
'use client'; 

import React from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faWhatsapp, faInstagram } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                
                <div className="footer-col contact-info">
                    <h3>تواصل معنا</h3>
                    <p>ELmok.coffee2025@gmail.com</p>
                    <p>هاتف: ٠١٠٦٩٥٦٥٠٧٨</p>
                    <p>متوفر عبر الإنترنت فقط</p>
                </div>

                <div className="footer-col shop-links">
                    <h3>المتجر</h3>
                    <ul>
                        {/* بقي رابط الأصول/الخلطات (صفحة المنتجات) */}
                        <li><Link href="#products">الأصول الفردية والخلطات</Link></li>
                        {/* بقي رابط الاشتراكات */}
                        <li><Link href="/subscriptions">صناديق الاشتراك</Link></li>
                        {/* تم حذف: الشحن والإرجاع، سياسة المتجر، وسائل الدفع */}
                    </ul>
                </div>

                <div className="footer-col social-media">
                    <h3>تابعنا</h3>
                    <div className="social-icons">
                        {/* فيسبوك */}
                        <a href="https://www.facebook.com/share/1BGcq8oE6P/" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faFacebookF} />
                        </a>
                        {/* واتساب كوميونيتي */}
                        <a href="https://chat.whatsapp.com/EzkTiwAraqF57ievUHndPG" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faWhatsapp} />
                        </a>
                        {/* انستغرام */}
                        <a href="https://www.instagram.com/el_mok2025?igsh=Z3VpYzNvZGM0MmIx" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>
                    </div>
                </div>

            </div>
            <div className="footer-bottom">
                <p>© ٢٠٢٥ متجر EL-MOK للقهوة</p>
            </div>
        </footer>
    );
};

export default Footer;