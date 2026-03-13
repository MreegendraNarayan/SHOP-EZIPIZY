import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand & Setup */}
                    <div>
                        <Link to="/" className="inline-block mb-6">
                            <span className="text-3xl font-black tracking-tighter text-white">
                                SHOP<span className="text-orange-500">EZ</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 mb-6">
                            Your one-stop destination for premium products. Experience seamless shopping with AI-driven recommendations.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-400 hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-gray-400 hover:text-white hover:underline transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-white hover:underline transition-colors">About Us</Link></li>
                            <li><Link to="/products" className="text-gray-400 hover:text-white hover:underline transition-colors">Shop All</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-white hover:underline transition-colors">Contact Support</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Customer Service</h3>
                        <ul className="space-y-4">
                            <li><Link to="/faq" className="text-gray-400 hover:text-white hover:underline transition-colors">FAQ</Link></li>
                            <li><Link to="/returns" className="text-gray-400 hover:text-white hover:underline transition-colors">Return Policy</Link></li>
                            <li><Link to="/shipping" className="text-gray-400 hover:text-white hover:underline transition-colors">Shipping Info</Link></li>
                            <li><Link to="/privacy" className="text-gray-400 hover:text-white hover:underline transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                                <span className="text-gray-400">Knowlege Park III , Gautam Buddha Nagar Greater Noida Uttar Pradesh</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                                <span className="text-gray-400">+91 9508019871</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                                <span className="text-gray-400">amitofficialcs@gmail.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} ShopEZ. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="MasterCard" className="h-4" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/2560px-PayPal.svg.png" alt="PayPal" className="h-4" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
