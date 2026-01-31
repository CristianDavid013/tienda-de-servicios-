// React import removed as not used

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 pt-16 pb-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    <div className="col-span-1">
                        <h4 className="font-bold text-gray-900 mb-4">Categories</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:underline">Graphics & Design</a></li>
                            <li><a href="#" className="hover:underline">Digital Marketing</a></li>
                            <li><a href="#" className="hover:underline">Writing & Translation</a></li>
                            <li><a href="#" className="hover:underline">Video & Animation</a></li>
                            <li><a href="#" className="hover:underline">Music & Audio</a></li>
                        </ul>
                    </div>
                    <div className="col-span-1">
                        <h4 className="font-bold text-gray-900 mb-4">About</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:underline">Careers</a></li>
                            <li><a href="#" className="hover:underline">Press & News</a></li>
                            <li><a href="#" className="hover:underline">Partnerships</a></li>
                            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                            <li><a href="#" className="hover:underline">Terms of Service</a></li>
                        </ul>
                    </div>
                    <div className="col-span-1">
                        <h4 className="font-bold text-gray-900 mb-4">Support</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:underline">Help & Support</a></li>
                            <li><a href="#" className="hover:underline">Trust & Safety</a></li>
                            <li><a href="#" className="hover:underline">Selling on ServicePro</a></li>
                            <li><a href="#" className="hover:underline">Buying on ServicePro</a></li>
                        </ul>
                    </div>
                    <div className="col-span-1">
                        <h4 className="font-bold text-gray-900 mb-4">Community</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:underline">Customer Success Stories</a></li>
                            <li><a href="#" className="hover:underline">Community Hub</a></li>
                            <li><a href="#" className="hover:underline">Forum</a></li>
                            <li><a href="#" className="hover:underline">Events</a></li>
                            <li><a href="#" className="hover:underline">Blog</a></li>
                        </ul>
                    </div>
                    <div className="col-span-1">
                        <h4 className="font-bold text-gray-900 mb-4">More From ServicePro</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:underline">ServicePro Business</a></li>
                            <li><a href="#" className="hover:underline">ServicePro Pro</a></li>
                            <li><a href="#" className="hover:underline">ServicePro Logo Maker</a></li>
                            <li><a href="#" className="hover:underline">ServicePro Guides</a></li>
                            <li><a href="#" className="hover:underline">Get Inspired</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                        <span className="text-2xl font-display font-black text-gray-400 tracking-tighter">
                            Service<span className="text-gray-400">Pro.</span>
                        </span>
                        <span className="text-sm text-gray-400">© ServicePro International Ltd. 2026</span>
                    </div>
                    <div className="flex gap-6">
                        {/* Social Icons Placeholders */}
                        <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                        <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                        <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                        <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
