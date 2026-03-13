import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductRow from '../components/ProductRow';
import axios from 'axios';
import { allDummyProducts } from '../data/dummyProducts';
import { Sparkles, Zap, Star } from 'lucide-react';



const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Fetch recent products from API
                const { data } = await axios.get('/api/products?page=1&sort=newest');

                // Combine API products with some dummy products ensuring full rows
                const liveProducts = data.products.map(p => ({
                    ...p,
                    id: p._id, // map _id to id for ProductRow compatibility
                    original: p.price + 50, // mock original price
                    offer: 'Special Deal',
                    image: p.image || p.images[0]
                }));

                setProducts([...liveProducts, ...allDummyProducts]);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products', error);
                setProducts(allDummyProducts);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Helper to safely slice products
    const getSlice = (start, end) => products.slice(start, end).length > 0 ? products.slice(start, end) : allDummyProducts.slice(start, end);

    return (
        <div className="bg-slate-50 min-h-screen pb-16 font-sans antialiased">
            <CategorySection />
            <HeroSection />

            {!loading ? (
                <div className="space-y-6 mt-6 max-w-[1400px] mx-auto">
                    {/* AI Recommendation System */}
                    <ProductRow
                        title={<span className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-indigo-600" /> AI Recommended For You</span>}
                        subtitle="Personalized smart picks curated just for your unique style"
                        products={getSlice(0, 6)}
                        bgColor="bg-transparent"
                        headerBg="bg-white border-b border-slate-100"
                    />

                    {/* Niche All Product Section */}
                    <ProductRow
                        title={<span className="flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" /> Niche All Products</span>}
                        subtitle="Explore rare and exclusive finds across all premium categories"
                        products={getSlice(6, 12)}
                        bgColor="bg-transparent"
                        headerBg="bg-white border-b border-slate-100"
                    />

                    <ProductRow
                        title="Top Deals on Tech"
                        products={getSlice(12, 18)}
                        bgColor="bg-transparent"
                        headerBg="bg-white border-b border-slate-100"
                    />

                    {/* Premium highlighted section */}
                    <ProductRow
                        title={<span className="flex items-center gap-2"><Zap className="w-5 h-5 text-yellow-400" /> Flash Deals</span>}
                        subtitle="Grab these limited-time offers before they vanish!"
                        products={getSlice(18, 24)}
                        bgColor="bg-transparent"
                        headerBg="bg-slate-900 border-b border-slate-800"
                    />

                    <ProductRow
                        title="Best Deals on Furniture"
                        products={getSlice(0, 5)}
                        bgColor="bg-transparent"
                        headerBg="bg-white border-b border-slate-100"
                    />
                </div>
            ) : (
                <div className="flex justify-center items-center h-64 mt-12 bg-slate-50">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                </div>
            )}
        </div>
    );
};

export default HomePage;
