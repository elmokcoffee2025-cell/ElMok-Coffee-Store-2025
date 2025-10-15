// src/app/page.tsx
'use client'; 

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import products from '@/data/products';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMugHot, faCoffee, faChevronDown, faArrowRight, faRulerVertical, faEye } from '@fortawesome/free-solid-svg-icons';
import { useStore } from '@/context/StoreContext'; 

const HomePage = () => {
    const featuredProducts = products.filter(p => p.isFeatured);
    const [scrolled, setScrolled] = useState(false);
    const { getCartCount, wishlist } = useStore(); 

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToProducts = () => {
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="main-content">
            <Header />
            <main>
                
                {/* قسم الهيرو / الفيديو */}
                <section className="hero-section">
                    <video autoPlay loop muted className="hero-video" style={{ width: '100vw', height: '100vh', objectFit: 'cover' }}>
                        <source src="/media/video.mp4" type="video/mp4" />
                        <Image src="/media/hero-bg.jpg" alt="خلفية القهوة" layout="fill" objectFit="cover" />
                    </video>
                    <div className="video-overlay"></div>

                    <div className="hero-content">
                        <h1>قهوتك، كما يجب أن تكون</h1>
                        <p>نحن نؤمن بأن كل كوب قهوة هو تجربة فريدة. اكتشف خلطاتنا المحمصة بعناية.</p>
                        <button onClick={scrollToProducts} className="cta-button">
                            اكتشف منتجاتنا <FontAwesomeIcon icon={faArrowRight} style={{ marginRight: '10px' }} />
                        </button>
                        <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', color: 'white', cursor: 'pointer' }} onClick={scrollToProducts}>
                            <FontAwesomeIcon icon={faChevronDown} style={{ fontSize: '2rem', animation: 'bounce 1.5s infinite' }} />
                        </div>
                    </div>
                </section>
                
                {/* قسم صورة الحبوب المبعثرة (تم تكبيرها وجعلها أوضح) */}
                <section style={{ width: '100%', height: '50vh', position: 'relative', overflow: 'hidden' }}>
                    <Image
                        src="/media/scattered-beans-footer.png" // استخدام الصورة المبعثرة
                        alt="حبوب قهوة مبعثرة عالية الجودة"
                        layout="fill"
                        objectFit="cover" // **لتغطية العرض بالكامل (عرض الشاشة)**
                        opacity={0.5} // **زيادة الشفافية للوضوح** (كانت 0.3)
                        quality={100} 
                        priority
                        unoptimized={true}
                    />
                </section>
                
                {/* قسم عن الموك (تم حذف زر اعرف المزيد) */}
                <section style={{ padding: '4rem 5%', textAlign: 'center', backgroundColor: 'var(--card-bg-color)' }}>
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '2.5rem', color: 'var(--accent-color)', marginBottom: '1.5rem' }}>
                            <FontAwesomeIcon icon={faMugHot} style={{ marginLeft: '15px' }} />
                            عن متجر EL-MOK
                        </h2>
                        <p style={{ fontSize: '1.1rem', color: 'white', lineHeight: '1.8' }}>
                            متجر EL-MOK هو وجهتك نحو قهوة أصيلة ومحمصة بعناية فائقة. نجمع بين أفضل أنواع الحبوب من جميع أنحاء العالم ونقوم بتحميصها محلياً بأيدي خبراء، لنوفر لك تجربة قهوة استثنائية سواء كنت تفضل الإسبريسو القوي أو القهوة المقطرة ذات النكهات المعقدة. جودة حبوبنا هي أولويتنا لضمان كوب قهوة لا يُنسى في كل مرة.
                        </p>
                        {/* تم حذف زر Link href="/about" className="cta-button" هنا */}
                    </div>
                </section>


                {/* قسم المنتجات المميزة */}
                <section id="products" style={{ padding: '4rem 5%', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', color: 'var(--accent-color)', marginBottom: '3rem' }}>
                        <FontAwesomeIcon icon={faCoffee} style={{ marginLeft: '15px' }} />
                        منتجاتنا المميزة
                    </h2>
                    
                    <div className="products-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    
                    <Link href="/products" className="cta-button secondary" style={{ marginTop: '3rem' }}>
                        عرض كل المنتجات
                    </Link>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default HomePage;