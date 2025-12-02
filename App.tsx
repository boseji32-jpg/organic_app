import React, { useState, useEffect, useCallback } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { ShoppingCart, Package, Truck, Info, Menu, X, LogOut, Heart, MapPin, ListOrdered, CheckCircle, Search, Star, Plus, Minus, CreditCard, Lock, ChevronRight, ChevronLeft, Grid, List, Leaf } from 'lucide-react';
import { Header, Footer } from './components/Layout';
import { PageName, RouteParams, User } from './types';
import { mockProducts, mockUser, categories } from './data';

// --- FIREBASE SETUP ---
const firebaseConfig = typeof (window as any).__firebase_config !== 'undefined' ? JSON.parse((window as any).__firebase_config) : {};
const useFirebase = () => {
  const [db, setDb] = useState<any>(null);
  const [auth, setAuth] = useState<any>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      if (Object.keys(firebaseConfig).length === 0) {
        console.warn("Firebase config missing. Using mock auth.");
        setLoading(false);
        return;
      }
      
      const app = initializeApp(firebaseConfig);
      const authInstance = getAuth(app);
      setDb(getFirestore(app));
      setAuth(authInstance);

      const unsubscribe = onAuthStateChanged(authInstance, (u) => {
        if (u) {
            // In a real app, fetch extra user data from Firestore here
            setUser({ ...mockUser, id: u.uid }); 
        } else {
            signInAnonymously(authInstance).catch(console.error);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    } catch (e) {
      console.error("Firebase init error", e);
      setLoading(false);
    }
  }, []);

  return { db, auth, user, setUser, loading };
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageName>('Home');
  const [routeParams, setRouteParams] = useState<RouteParams>({});
  const { auth, user, setUser, loading } = useFirebase();
  const [cart, setCart] = useState<{id: number, qty: number}[]>([{id: 9, qty: 1}, {id: 6, qty: 1}, {id: 7, qty: 1}]); // Pre-filled for demo

  const navigate = useCallback((page: PageName, params: RouteParams = {}) => {
    setCurrentPage(page);
    setRouteParams(params);
    window.scrollTo(0, 0);
  }, []);

  const handleLogout = async () => {
    if (auth) await signOut(auth);
    setUser(null);
    navigate('Home');
  };

  const handleLogin = () => {
      // Simulating login
      setUser(mockUser);
      navigate('Dashboard');
  }

  if (loading) return <div className="h-screen w-full flex items-center justify-center text-primary">Loading...</div>;

  // --- PAGES ---

  const HomePage = () => (
    <div className="space-y-12">
        {/* Hero */}
        <div className="relative rounded-2xl overflow-hidden min-h-[500px] flex items-end p-8 md:p-12 bg-cover bg-center" style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.5)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuBiHlnLFPwe20_RVpwpeNcPrShsLEGYDSZsKazcXWFZ7ZMxZVq0rbk0zb_y75mBso_BH6S0IGtFUsnPGwyW7NATDylqpNimt_UtNPqs1vT5V1YAZXLVmdwx8ZttcHXs-GLDBNFrsIol_rAYTEJuLZyVi3vMc5OLtGmjLoKlVkRvBwIQ2gO7vaBUp1tpmY_f4yXtj53_kyGnSLQFjqEV4lz5h4J8fupFlK_rS0hjk4wt3Qm3SMqaVPT2hXceD6pZm3fcw1bHhSkRUw8')`}}>
            <div className="relative z-10 max-w-2xl text-white">
                <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4 drop-shadow-md">Fresh Fall Harvest Is Here</h1>
                <p className="text-lg md:text-xl mb-8 drop-shadow-md opacity-90">Discover the best seasonal organic produce, delivered straight from the farm to your door.</p>
                <button onClick={() => navigate('PLP')} className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-lg font-bold transition-colors">
                    Shop Now
                </button>
            </div>
        </div>

        {/* Featured Categories */}
        <section>
            <h2 className="text-2xl font-bold mb-6">Featured Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    {name: 'Vegetables', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjn_QGoZtpH2r9iZdjfkLAEBFmYrmdmkoW53nUTLyJkm8AdpYaSAEzU_SMgwbP2v5m--g1SounKkqczQ0cmd72tUaagonQmEslwzq1218FqfN7yDaKQK2OUUIqHjDHn7TRTTYR0_JwZymTbU4EeeKb-SpqXXNBOBThNgKysiPO5WnFx0qa-qbZqyZQr72cYIrkiM3U-3rat0h3_L8CabLPKz47uSNcDXHej00mbEtpiFLn8uu0XLa_BwxHRE9GdSAUheWbb2xvuFM'},
                    {name: 'Fruits', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7uMZCozk84W4ucgfiUyNnMSuRpsfAHiHtX_PBQzxUeznxcfXwkaGKAONdiKOqBTSBefh_5d-q8Dggc9P1gqX1OcF7zLvnqmZ_Ww7PQFUYWplaUN_wooF_XXE8ei4dLwZfbomL1_oLO5FSpohtPBqAkOa-g8LnCnpzvkAkalcgvxnusQiaJK8ZApNih9P9lwc3cMw4ABVFFA-MNqks7YQkvWAfbTyujepatS3YbYKDa5po89TOQaEhea8_1xhkTckIEfH1WwC5tQI'},
                    {name: 'Dairy & Eggs', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrTvoCA-VdTO03P4UK_0YeB5mkSsK9W7liLvNCYYZ2kI1GZhV46p0Hr0siH0TGj9Uw9l4l_d7gO_CeM2Wm5TG87yxrf-cvZKi_16h05JYjWWIZ2uRfsbiqhELOSqxdTZnqd-Gpzmxpf7o64uidUh8EgV0Cu4-njjwwkptM8gPj8DzIQ47pcCum-OJ2WPxYWSwbmGL-SMogbJ5KNCbvoJNveces_BSToD6td0zUfNtxHGkrTYHEr1AirdwsauRiOIIA7wwyDY9l96Q'},
                    {name: 'Pantry', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8F5J566PQTK0Rbuk4zvDG9QmkjwCP8yJ_-LlWbifdUOE54fakLATbwJ9Gt8lPOFbOrlIO1untmOH8VHt_6z_flVkcGc1osm4VaaS6kAovHGM74cr4CT7Rm7U6Udz23jeeuxk3uqEQy5_KMIif21Xu2-16tr59v1yR28OiMItORX0YLq1g4CcNTgZdBvgEKN2rjk4gkV4WjMmK2U3LpI4bnNYaHptqfWFQOIhNzjJTp-VdFmFAsJHZYOQ7tQYTY6u9BwncrHRTddc'}
                ].map((cat, idx) => (
                    <div key={idx} onClick={() => navigate('PLP', {category: cat.name})} className="group cursor-pointer relative rounded-xl overflow-hidden aspect-[4/3]">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{backgroundImage: `url(${cat.img})`}} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                            <h3 className="text-white font-bold text-lg">{cat.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Promotions */}
        <section>
             <h2 className="text-2xl font-bold mb-6">Current Promotions</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-primary/10 rounded-xl overflow-hidden flex flex-col md:flex-row">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTAmnCMX06Sf4X1wFGCndeWGJU_jOdadulvazmswn82YQyjlinlrxDgPG-kZkhjcEUxR8fzcrSHT6qs2S-5JECQJUiQEJAyRWMMSIrjc6OYLjSEHZVRc0X7bWKSNCHdYWXTi5qZ4vKfEJUOkh_aSNmCpdSumd01r7GWbBMvTzSrVejYisZLpaxKZEtmMapTbdIfRFad_9N5rZBt6eKxe8kZQXCW0CDRpwxkaKHL4J3R3QzwiMrhOv2OnEnIVwMQgk-WLzYH4G64Ws" alt="Promo" className="w-full md:w-5/12 h-48 md:h-auto object-cover" />
                    <div className="p-6 flex flex-col justify-center items-start">
                        <h3 className="text-xl font-bold mb-2">Weekly Specials</h3>
                        <p className="text-gray-600 mb-4 text-sm">Save up to 20% on our hand-picked selection of fresh produce this week.</p>
                        <button onClick={() => navigate('Deals')} className="text-primary font-bold hover:underline">View Deals</button>
                    </div>
                </div>
                 <div className="bg-primary/10 rounded-xl overflow-hidden flex flex-col md:flex-row">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpm8qcc2DpdkczR8WPJ424i3Oo_1Bgv2pLM81znhHM_MBDVHU-iuxKIri6Xxbe8Kw7dERmBRF-RgeFmcPJI6HZ0tASUKQHjOcFsbSi5tjktyiMGvr0DdzrsB_b0bqb4-5eCdpiXmMI2cAVr4VS2GJkeol3veC2bPChe-3N_I1Gzn-KnegOBJ0zpflO2gAj4xAW6aaEmbER6dQaZnqZAPhZ19qCujS362v88U8MRFQ9CAg3VM0HixjYHAzZhiLInpzu5Pu1SVqB66w" alt="Promo" className="w-full md:w-5/12 h-48 md:h-auto object-cover" />
                    <div className="p-6 flex flex-col justify-center items-start">
                        <h3 className="text-xl font-bold mb-2">Bundle & Save</h3>
                        <p className="text-gray-600 mb-4 text-sm">Get everything you need for healthy meals with our curated bundles.</p>
                        <button onClick={() => navigate('PLP')} className="text-primary font-bold hover:underline">Explore Bundles</button>
                    </div>
                </div>
             </div>
        </section>

        {/* Features */}
        <section className="py-12 border-t border-border-light">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="bg-primary/10 p-4 rounded-full text-primary"><CheckCircle className="w-8 h-8" /></div>
                    <h3 className="font-bold text-lg">Certified Organic</h3>
                    <p className="text-gray-500 text-sm max-w-xs">100% certified organic, free from pesticides and GMOs.</p>
                </div>
                <div className="flex flex-col items-center gap-3">
                    <div className="bg-primary/10 p-4 rounded-full text-primary"><Leaf className="w-8 h-8" /></div>
                    <h3 className="font-bold text-lg">Locally Sourced</h3>
                    <p className="text-gray-500 text-sm max-w-xs">Partnering with local farms to bring you freshness.</p>
                </div>
                <div className="flex flex-col items-center gap-3">
                    <div className="bg-primary/10 p-4 rounded-full text-primary"><Truck className="w-8 h-8" /></div>
                    <h3 className="font-bold text-lg">Fast Delivery</h3>
                    <p className="text-gray-500 text-sm max-w-xs">Farm-fresh goodness delivered straight to your doorstep.</p>
                </div>
            </div>
        </section>
    </div>
  );

  const CategoriesPage = () => (
    <div className="space-y-8">
        <h1 className="text-4xl font-black mb-8 text-center">Shop by Category</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
                <div key={idx} onClick={() => navigate('PLP', {category: cat.name})} className="group cursor-pointer">
                    <div className="aspect-square rounded-xl overflow-hidden mb-4 relative">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{backgroundImage: `url(${cat.image})`}} />
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                         <p className="absolute bottom-4 left-4 text-white font-bold text-lg">{cat.name}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );

  const PLPPage = () => {
    const filteredProducts = mockProducts.filter(p => {
        let match = true;
        if (routeParams.category) {
            match = match && p.category === routeParams.category;
        }
        if (routeParams.query) {
            const q = routeParams.query.toLowerCase();
            match = match && (
                p.name.toLowerCase().includes(q) || 
                p.category.toLowerCase().includes(q) ||
                (p.description || '').toLowerCase().includes(q)
            );
        }
        return match;
    });

    return (
    <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
                <div className="flex justify-between items-center">
                    <h2 className="font-bold text-lg">Filters</h2>
                    <button className="text-primary text-sm font-medium hover:underline">Clear All</button>
                </div>
                {[
                    {title: "Certification", items: ["USDA Organic", "Non-GMO Project", "Fair Trade"]},
                    {title: "Dietary Needs", items: ["Vegan", "Gluten-Free", "Keto-Friendly"]}
                ].map((section, idx) => (
                    <div key={idx} className="border-t border-border-light pt-4 space-y-3">
                        <h3 className="font-semibold">{section.title}</h3>
                        {section.items.map((item) => (
                            <label key={item} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-primary">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary border-gray-300" defaultChecked={idx===0 && item==="USDA Organic"} />
                                {item}
                            </label>
                        ))}
                    </div>
                ))}
                <div className="border-t border-border-light pt-4">
                     <h3 className="font-semibold mb-4">Price Range</h3>
                     <input type="range" className="w-full accent-primary" />
                     <div className="flex justify-between text-xs text-gray-500 mt-2">
                         <span>$0</span><span>$100+</span>
                     </div>
                </div>
                <button className="w-full bg-primary text-white font-bold py-2 rounded-lg hover:bg-primary-hover">Apply Filters</button>
            </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
            <div className="flex justify-between items-end mb-6">
                <div>
                     <div className="flex gap-2 text-sm text-gray-500 mb-2">
                        <span>Home</span> / <span>Shop</span> / <span className="font-medium text-text-light">{routeParams.query ? `Search Results` : (routeParams.category || 'All Products')}</span>
                     </div>
                    <h1 className="text-3xl font-black">{routeParams.query ? `Results for "${routeParams.query}"` : (routeParams.category || 'All Products')}</h1>
                </div>
                <div className="flex items-center gap-4">
                    <p className="text-sm text-gray-500 hidden sm:block">Showing {filteredProducts.length} results</p>
                    <div className="flex gap-2">
                         <button className="p-2 rounded bg-subtle-light text-text-light"><List className="w-5 h-5"/></button>
                         <button className="p-2 rounded text-gray-400 hover:bg-subtle-light"><Grid className="w-5 h-5"/></button>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((p) => (
                    <div key={p.id} onClick={() => navigate('PDP', {productId: p.id})} className="flex bg-white border border-border-light rounded-xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer p-4 gap-6 items-center">
                        <img src={p.image} alt={p.name} className="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                        <div className="flex-grow">
                            <h3 className="text-lg font-bold text-text-light">{p.name}</h3>
                            <p className="text-sm text-gray-500 mt-1">{p.weight}, {p.category}</p>
                            {p.rating && (
                                <div className="flex items-center gap-1 mt-2">
                                     <Star className="w-4 h-4 fill-primary text-primary" />
                                     <span className="text-sm font-medium">{p.rating}</span>
                                     <span className="text-xs text-gray-400">({p.reviews})</span>
                                </div>
                            )}
                        </div>
                        <div className="flex-shrink-0 text-right min-w-[120px]">
                            <p className="text-xl font-bold mb-3">${p.price}</p>
                            <button onClick={(e) => {e.stopPropagation();}} className="bg-primary hover:bg-primary-hover text-white text-sm font-bold py-2 px-4 rounded-lg w-full flex items-center justify-center gap-2">
                                <ShoppingCart className="w-4 h-4" /> Add
                            </button>
                        </div>
                    </div>
                ))
                ) : (
                    <div className="text-center py-20 bg-subtle-light rounded-xl border border-border-light">
                        <p className="text-gray-500 text-lg mb-2">No products found matching your criteria.</p>
                        <button onClick={() => navigate('PLP', {})} className="text-primary font-bold hover:underline">View All Products</button>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {filteredProducts.length > 0 && (
            <div className="flex justify-center mt-10 gap-2">
                <button className="p-2 rounded-lg text-gray-400 hover:bg-subtle-light"><ChevronLeft className="w-5 h-5" /></button>
                {[1,2,3].map(n => (
                    <button key={n} className={`w-9 h-9 rounded-lg font-medium text-sm ${n === 1 ? 'bg-primary text-white' : 'hover:bg-subtle-light text-text-light'}`}>{n}</button>
                ))}
                <span className="w-9 h-9 flex items-center justify-center">...</span>
                <button className="p-2 rounded-lg text-gray-400 hover:bg-subtle-light"><ChevronRight className="w-5 h-5" /></button>
            </div>
            )}
        </main>
    </div>
  )};

  const PDPPage = () => {
    const product = mockProducts.find(p => p.id === routeParams.productId) || mockProducts[4]; // Default to oranges
    return (
        <div className="max-w-7xl mx-auto">
             <div className="flex gap-2 text-sm text-gray-500 mb-6">
                <span>Home</span> / <span>{product.category}</span> / <span className="font-medium text-text-light">{product.name}</span>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-4">
                    <div className="aspect-square bg-cover bg-center rounded-2xl" style={{backgroundImage: `url(${product.image})`}} />
                    <div className="grid grid-cols-4 gap-4">
                         {[product.image, ...mockProducts.slice(0,3).map(p=>p.image)].map((img, i) => (
                            <div key={i} className={`aspect-square bg-cover bg-center rounded-lg cursor-pointer border-2 ${i===0?'border-primary':'border-transparent'}`} style={{backgroundImage: `url(${img})`}} />
                         ))}
                    </div>
                </div>

                <div className="space-y-8 py-4">
                     <div>
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-bold px-3 py-1 rounded-full mb-4">
                            <CheckCircle className="w-4 h-4" /> USDA Organic Certified
                        </div>
                        <h1 className="text-4xl font-black mb-2">{product.name}</h1>
                        <p className="text-lg text-gray-600">Juicy, sun-ripened, and packed with Vitamin C.</p>
                     </div>

                     <div className="text-4xl font-bold text-primary">${product.price} / lb</div>

                     <div className="space-y-4">
                        <label className="font-semibold">Quantity</label>
                        <div className="flex items-center border border-border-light rounded-lg w-fit">
                            <button className="px-4 py-2 hover:bg-subtle-light">-</button>
                            <input type="text" value="1" className="w-12 text-center border-none focus:ring-0" readOnly />
                            <button className="px-4 py-2 hover:bg-subtle-light">+</button>
                        </div>
                     </div>

                     <button className="w-full bg-primary hover:bg-primary-hover text-white h-14 rounded-xl font-bold text-lg flex items-center justify-center gap-2">
                        <ShoppingCart className="w-5 h-5" /> Add to Cart
                     </button>
                </div>
             </div>

             <div className="mt-16 border-t border-border-light pt-8">
                <div className="flex gap-8 border-b border-border-light mb-8">
                    <button className="pb-4 border-b-2 border-primary text-primary font-bold text-lg">Description</button>
                    <button className="pb-4 border-b-2 border-transparent text-gray-500 hover:text-text-light font-medium text-lg">Nutritional Facts</button>
                    <button className="pb-4 border-b-2 border-transparent text-gray-500 hover:text-text-light font-medium text-lg">Reviews (125)</button>
                </div>
                <div className="prose max-w-none text-gray-600">
                    <h3 className="text-2xl font-bold text-text-light mb-4">From Sun-Kissed Groves to Your Table</h3>
                    <p className="mb-4">Experience the unparalleled taste of our certified organic oranges, grown in nutrient-rich soil and picked at the peak of ripeness. Each orange is a burst of natural sweetness and vibrant citrus flavor, free from synthetic pesticides and fertilizers.</p>
                    <ul className="list-disc list-inside space-y-2">
                        <li>100% USDA Certified Organic</li>
                        <li>Rich in Vitamin C and Antioxidants</li>
                        <li>Sustainably farmed and hand-picked</li>
                    </ul>
                </div>
             </div>
        </div>
    );
  };

  const CartPage = () => (
    <div className="max-w-7xl mx-auto py-8">
        <h1 className="text-3xl font-bold mb-2">Your Shopping Bag</h1>
        <p className="text-gray-500 mb-8">You have 3 item(s) in your bag.</p>

        <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 space-y-6">
                {cart.map((item, idx) => {
                    const product = mockProducts.find(p => p.id === item.id) || mockProducts[0];
                    return (
                        <div key={idx} className="flex gap-6 py-6 border-b border-border-light last:border-0">
                            <img src={product.image} alt={product.name} className="w-28 h-28 object-cover rounded-lg bg-gray-100" />
                            <div className="flex-1 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-lg">{product.name}</h3>
                                        <p className="text-sm text-gray-500">{product.weight}</p>
                                    </div>
                                    <p className="font-bold text-lg">${product.price}</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center border border-border-light rounded-lg">
                                        <button className="px-3 py-1 hover:bg-subtle-light rounded-l-lg"><Minus className="w-4 h-4"/></button>
                                        <span className="w-8 text-center text-sm">{item.qty}</span>
                                        <button className="px-3 py-1 hover:bg-subtle-light rounded-r-lg"><Plus className="w-4 h-4"/></button>
                                    </div>
                                    <button className="text-sm font-medium text-gray-500 hover:text-red-500 transition-colors">Remove</button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="lg:w-[380px] h-fit p-6 border border-border-light rounded-xl bg-white shadow-sm">
                 <h2 className="font-bold text-xl mb-6">Order Summary</h2>
                 <div className="space-y-3 text-sm border-b border-border-light pb-6 mb-6">
                    <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>$13.48</span></div>
                    <div className="flex justify-between text-gray-600"><span>Shipping</span><span>$5.00</span></div>
                    <div className="flex justify-between text-gray-600"><span>Tax</span><span>$1.21</span></div>
                 </div>
                 <div className="flex justify-between font-bold text-lg mb-6"><span>Total</span><span>$19.69</span></div>
                 
                 <div className="mb-6">
                    <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Coupon Code</label>
                    <div className="flex gap-2">
                        <input type="text" placeholder="Enter code" className="flex-1 rounded-lg bg-subtle-light border-none text-sm" />
                        <button className="bg-primary/20 text-primary font-bold px-4 py-2 rounded-lg text-sm hover:bg-primary/30">Apply</button>
                    </div>
                 </div>

                 <button onClick={() => navigate('CheckoutShipping')} className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-lg shadow-lg shadow-primary/20 transition-all">
                    Proceed to Checkout
                 </button>
            </div>
        </div>
    </div>
  );

  const CheckoutShippingPage = () => (
    <div className="max-w-5xl mx-auto py-8">
        <div className="text-center mb-12">
            <h1 className="text-3xl font-black mb-2">Checkout</h1>
            <p className="text-gray-500">Step 1 of 2: Shipping & Delivery</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
                 <div>
                    <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                    <div className="space-y-4">
                        <label className="flex items-start gap-4 p-4 border-2 border-primary bg-primary/5 rounded-xl cursor-pointer">
                            <input type="radio" name="address" defaultChecked className="mt-1 text-primary focus:ring-primary" />
                            <div>
                                <p className="font-bold text-text-light">Jane Doe</p>
                                <p className="text-sm text-gray-600">123 Green St, Apt 4B, Farmville, CA 90210</p>
                            </div>
                        </label>
                        <button className="flex items-center gap-2 text-primary font-bold text-sm pl-2">
                            <Plus className="w-4 h-4" /> Add a new address
                        </button>
                    </div>
                 </div>

                 <div>
                    <h2 className="text-xl font-bold mb-4">Delivery Slot <span className="text-red-500">*</span></h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Date</label>
                            <input type="date" className="w-full rounded-lg border-border-light bg-subtle-light" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium mb-1">Time</label>
                            <select className="w-full rounded-lg border-border-light bg-subtle-light">
                                <option>1:00 PM - 3:00 PM</option>
                            </select>
                        </div>
                    </div>
                 </div>

                 <button onClick={() => navigate('CheckoutPayment')} className="w-full md:w-auto px-8 bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-lg mt-4">
                    Continue to Payment
                 </button>
            </div>

            <div className="bg-subtle-light rounded-xl p-6 h-fit">
                <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                 <div className="space-y-4 mb-6">
                    {[{name: 'Organic Apples', price: 4.99, qty: 1, img: mockProducts[7].image}, {name: 'Free-Range Eggs', price: 11.98, qty: 2, img: mockProducts[6].image}].map((item, i) => (
                        <div key={i} className="flex justify-between items-center text-sm">
                             <div className="flex items-center gap-3">
                                <img src={item.img} className="w-10 h-10 rounded-lg object-cover" alt="" />
                                <div>
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-gray-500">Qty: {item.qty}</p>
                                </div>
                             </div>
                             <p className="font-medium">${item.price}</p>
                        </div>
                    ))}
                 </div>
                 <div className="border-t border-gray-200 my-4 pt-4 space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between"><span>Subtotal</span><span>$23.47</span></div>
                    <div className="flex justify-between"><span>Shipping</span><span>$5.00</span></div>
                    <div className="flex justify-between font-bold text-text-light text-base mt-2 pt-2 border-t border-gray-200"><span>Total</span><span>$30.35</span></div>
                 </div>
            </div>
        </div>
    </div>
  );

  const CheckoutPaymentPage = () => (
    <div className="max-w-7xl mx-auto py-8">
        <div className="mb-8">
             <div className="flex gap-2 text-sm text-gray-500">
                <span>Shipping</span> / <span className="text-text-light font-medium">Payment & Review</span>
             </div>
             <h1 className="text-3xl font-black mt-2">Payment & Review</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
                <div className="border border-border-light rounded-xl p-6 flex justify-between items-center bg-white">
                    <div>
                        <h3 className="font-bold">Shipping To</h3>
                        <p className="text-gray-600 text-sm mt-1">Jane Doe, 123 Green St...</p>
                    </div>
                    <button onClick={() => navigate('CheckoutShipping')} className="text-primary text-sm font-bold">Edit</button>
                </div>

                <div>
                    <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                    <div className="space-y-3">
                        <div className="border border-primary bg-primary/5 rounded-xl overflow-hidden">
                            <label className="flex items-center gap-4 p-4 cursor-pointer">
                                <input type="radio" name="payment" defaultChecked className="text-primary focus:ring-primary" />
                                <div>
                                    <p className="font-bold">Credit/Debit Card</p>
                                    <p className="text-sm text-gray-500">Pay securely with your card</p>
                                </div>
                            </label>
                            <div className="border-t border-primary/20 p-6 bg-white space-y-4">
                                <div>
                                    <label className="text-sm font-medium mb-1 block">Card Number</label>
                                    <div className="relative">
                                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full rounded-lg border-border-light pl-4 pr-10" />
                                        <CreditCard className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="text-sm font-medium mb-1 block">Expiry</label><input type="text" placeholder="MM/YY" className="w-full rounded-lg border-border-light" /></div>
                                    <div>
                                        <label className="text-sm font-medium mb-1 block">CVV</label>
                                        <div className="relative">
                                            <input type="text" placeholder="123" className="w-full rounded-lg border-border-light" />
                                            <Lock className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {['UPI', 'Net Banking', 'Cash on Delivery'].map((method) => (
                             <label key={method} className="flex items-center gap-4 p-4 border border-border-light rounded-xl cursor-pointer hover:bg-subtle-light">
                                <input type="radio" name="payment" className="text-primary focus:ring-primary" />
                                <span className="font-medium">{method}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 bg-subtle-light p-3 rounded-lg w-fit">
                    <CheckCircle className="w-4 h-4 text-green-500" /> 100% Secure Payments
                </div>
            </div>

            <div className="space-y-6">
                <div className="border border-border-light rounded-xl p-6 bg-white sticky top-24">
                    <h2 className="font-bold text-xl mb-6">Your Order</h2>
                    <div className="space-y-4 mb-6">
                         <div className="flex gap-4">
                            <img src={mockProducts[3].image} className="w-16 h-16 rounded-lg object-cover" alt="" />
                            <div className="flex-1">
                                <p className="font-medium text-sm">Organic Carrots (1kg)</p>
                                <p className="text-xs text-gray-500">Qty: 1</p>
                            </div>
                            <p className="font-medium text-sm">$3.99</p>
                         </div>
                         <div className="flex gap-4">
                            <img src={mockProducts[9].image} className="w-16 h-16 rounded-lg object-cover" alt="" />
                            <div className="flex-1">
                                <p className="font-medium text-sm">Sourdough Bread</p>
                                <p className="text-xs text-gray-500">Qty: 1</p>
                            </div>
                            <p className="font-medium text-sm">$5.50</p>
                         </div>
                    </div>
                    <div className="border-t border-gray-100 pt-4 space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between"><span>Subtotal</span><span>$19.47</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span>$5.00</span></div>
                        <div className="flex justify-between"><span>Tax</span><span>$1.22</span></div>
                    </div>
                    <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-xl text-primary">
                        <span>Total</span><span>$25.69</span>
                    </div>
                    <button onClick={() => navigate('OrderConfirmation')} className="w-full mt-6 bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-lg shadow-lg shadow-primary/20">
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    </div>
  );

  const OrderConfirmationPage = () => (
    <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black mb-4">Thank you for your order!</h1>
            <p className="text-gray-500 mb-2">Your order has been placed successfully. You will receive an email confirmation shortly.</p>
            <p className="text-lg mb-8">Order ID: <span className="font-bold text-text-light">#A582D90F</span></p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <button onClick={() => navigate('Dashboard')} className="bg-primary hover:bg-primary-hover text-white font-bold py-3 px-8 rounded-lg">Track Order</button>
                <button onClick={() => navigate('PLP')} className="text-gray-600 font-medium hover:text-primary underline">Continue Shopping</button>
            </div>

            <div className="border-t border-gray-100 pt-8 text-left grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div>
                    <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                    <div className="space-y-4">
                         <div className="flex gap-4 items-center">
                            <img src={mockProducts[3].image} className="w-16 h-16 rounded-lg object-cover" alt="" />
                            <div className="flex-1">
                                <p className="font-medium text-sm">Organic Carrots (1kg)</p>
                                <p className="text-xs text-gray-500">Qty: 1</p>
                            </div>
                            <p className="font-medium">$4.99</p>
                         </div>
                         <div className="flex gap-4 items-center">
                            <img src={mockProducts[6].image} className="w-16 h-16 rounded-lg object-cover" alt="" />
                            <div className="flex-1">
                                <p className="font-medium text-sm">Free-Range Eggs (12 ct)</p>
                                <p className="text-xs text-gray-500">Qty: 2</p>
                            </div>
                            <p className="font-medium">$11.98</p>
                         </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 space-y-1 text-sm text-gray-500">
                        <div className="flex justify-between"><span>Subtotal</span><span>$16.97</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span>$5.00</span></div>
                        <div className="flex justify-between font-bold text-text-light text-base mt-2"><span>Total</span><span>$21.97</span></div>
                    </div>
                 </div>
                 <div className="space-y-6">
                    <div>
                        <h3 className="font-bold text-lg mb-2">Shipping Address</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">Jane Doe<br/>123 Green St, Apt 4B<br/>Farmville, CA 90210<br/>United States</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-2">Payment</h3>
                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                            <CreditCard className="w-5 h-5" /> Visa ending in 1234
                        </div>
                    </div>
                 </div>
            </div>
        </div>
    </div>
  );

  const LoginPage = () => (
    <div className="min-h-[80vh] flex items-center justify-center p-4 bg-cover bg-center" style={{backgroundImage: `linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuATTd_q3SkSGsFH_p-bj-Xk3q_LDhZFY_gOsHN9K4W8iY8RqZSzc_9Dipcj0592idmzlKrsP8CHlmNBXKkh3D7kre-EOAW2iBB-yK9w7yyupJAHnDssPcG4qnG_O_gyEEoekHdS1m9PEiwO6IyB6XWSJXUc1NVq7woAH6OpR_0-GoNYxsDPT7F5tELrJYAYFwqViZf4LL-fQWx2GBMK_k3G2kR1u6pegtMrLjKBonti8VsNlJwU1mIWbdtiKvFVmI2-4mxQj7ZdUA0')`}}>
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl w-full max-w-md border border-border-light">
            <div className="text-center mb-8">
                 <h1 className="text-3xl font-black mb-2 text-text-light">Welcome Back!</h1>
                 <p className="text-gray-500">Enter your details to sign in.</p>
            </div>
            
            <div className="flex border-b border-border-light mb-8">
                <button className="flex-1 pb-4 border-b-2 border-primary font-bold text-primary">Login</button>
                <button className="flex-1 pb-4 border-b-2 border-transparent text-gray-400 font-bold hover:text-gray-600">Sign Up</button>
            </div>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
                <div>
                    <label className="block text-sm font-bold mb-2">Email Address</label>
                    <input type="email" placeholder="jane@example.com" className="w-full p-4 rounded-lg bg-subtle-light border border-transparent focus:bg-white focus:border-primary focus:ring-0 transition-colors" />
                </div>
                <div>
                    <div className="flex justify-between mb-2">
                        <label className="block text-sm font-bold">Password</label>
                        <a href="#" className="text-sm text-primary font-bold hover:underline">Forgot?</a>
                    </div>
                    <div className="relative">
                        <input type="password" placeholder="••••••••" className="w-full p-4 rounded-lg bg-subtle-light border border-transparent focus:bg-white focus:border-primary focus:ring-0 transition-colors" />
                        <Lock className="absolute right-4 top-4 text-gray-400 w-5 h-5" />
                    </div>
                </div>
                <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white font-bold p-4 rounded-lg shadow-lg shadow-primary/20 transition-all">
                    Log In
                </button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-gray-400 text-sm mb-4">Or continue with</p>
                <div className="flex gap-4">
                    <button className="flex-1 py-3 border border-border-light rounded-lg hover:bg-subtle-light font-medium text-sm flex items-center justify-center gap-2">
                         Google
                    </button>
                    <button className="flex-1 py-3 border border-border-light rounded-lg hover:bg-subtle-light font-medium text-sm flex items-center justify-center gap-2">
                         Apple
                    </button>
                </div>
            </div>
        </div>
    </div>
  );

  const DashboardPage = () => (
      <div className="max-w-7xl mx-auto py-8">
          <div className="flex items-center gap-4 mb-8">
               <div className="w-16 h-16 rounded-full bg-cover bg-center border-4 border-white shadow-md" style={{backgroundImage: `url(${user?.avatar || ''})`}}></div>
               <div>
                   <h1 className="text-3xl font-black">Hello, {user?.name.split(' ')[0]}!</h1>
                   <p className="text-gray-500">Welcome back to your dashboard.</p>
               </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* Recent Order */}
               <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-xl font-bold mb-4">Recent Order</h2>
                        <div className="bg-white border border-border-light rounded-xl p-6 flex flex-col md:flex-row gap-6 items-center shadow-sm">
                            <div className="flex-1 space-y-2 text-center md:text-left">
                                <p className="text-sm text-gray-500">Order #ORD-54321 • Oct 26, 2023</p>
                                <h3 className="text-xl font-bold">Status: <span className="text-green-600">Shipped</span></h3>
                                <p className="text-gray-600">Your organic vegetable box is on its way!</p>
                                <button onClick={() => navigate('OrderConfirmation')} className="mt-2 bg-primary text-white px-6 py-2 rounded-lg font-bold text-sm">Track Order</button>
                            </div>
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp9MHeqUkf9Z-CZDGriR5sfC5B6eUwb8j4qQ25NlSHpZDWURqwrWsN_6EeIfcnlAizbdehoOsCuhK_DUSueSo32kDg2iDQCSodA9i8tuL9oI36CNJQZJl5g3rgPTAlyOT8-Yyl3vlsrepqS8PrmBhSPpfge9UqXRrmQbse4rqlMHacSqacTKpDGByB0m3mhaG25aPJqDe7C_qzTbYUkWrj4iJe5PugnMRV-oV70Bi2IOAslH6qNT0FQ74gy7zGygZRH4t0OAL8lKY" className="w-full md:w-1/2 rounded-lg h-48 object-cover" alt="Order" />
                        </div>
                    </section>
                    
                    <section>
                        <h2 className="text-xl font-bold mb-4">Your Rewards</h2>
                        <div className="bg-gradient-to-r from-primary/10 to-orange-100 border border-primary/20 rounded-xl p-6 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white"><Star className="fill-current"/></div>
                                <div>
                                    <p className="text-2xl font-black text-text-light">{user?.rewards} Points</p>
                                    <p className="text-sm text-primary font-medium">Available to redeem</p>
                                </div>
                            </div>
                            <button className="bg-primary hover:bg-primary-hover text-white font-bold py-2 px-6 rounded-lg shadow-md">Redeem Now</button>
                        </div>
                    </section>
               </div>

               {/* Menu */}
               <div className="lg:col-span-1 space-y-4">
                   <h2 className="text-xl font-bold">Your Account</h2>
                   <div className="flex flex-col gap-2">
                        {[
                            {icon: ListOrdered, label: 'Order History', action: 'OrderHistory'},
                            {icon: MapPin, label: 'Saved Addresses', action: 'ProfileEdit'},
                            {icon: Heart, label: 'Wishlist', action: 'PLP'},
                            {icon: CreditCard, label: 'Payment Methods', action: 'ProfileEdit'},
                        ].map((item, i) => (
                             <button key={i} onClick={() => navigate(item.action as PageName)} className="flex items-center gap-4 p-4 rounded-xl bg-subtle-light hover:bg-gray-200 transition-colors font-medium text-text-light">
                                <item.icon className="text-primary w-5 h-5" /> {item.label}
                             </button>
                        ))}
                        <button onClick={handleLogout} className="flex items-center gap-4 p-4 rounded-xl bg-red-50 hover:bg-red-100 transition-colors font-medium text-red-600 mt-4">
                            <LogOut className="w-5 h-5" /> Logout
                        </button>
                   </div>
               </div>
          </div>
      </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-display bg-background-light text-text-light">
      <Header navigate={navigate} user={user} onLogout={handleLogout} cartCount={cart.reduce((acc, i) => acc + i.qty, 0)} />
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        {currentPage === 'Home' && <HomePage />}
        {currentPage === 'Categories' && <CategoriesPage />}
        {currentPage === 'PLP' && <PLPPage />}
        {currentPage === 'PDP' && <PDPPage />}
        {currentPage === 'Cart' && <CartPage />}
        {currentPage === 'CheckoutShipping' && <CheckoutShippingPage />}
        {currentPage === 'CheckoutPayment' && <CheckoutPaymentPage />}
        {currentPage === 'OrderConfirmation' && <OrderConfirmationPage />}
        {currentPage === 'Login' && <LoginPage />}
        {currentPage === 'Dashboard' && <DashboardPage />}
        {['Search', 'Deals', 'OrderHistory', 'ProfileEdit', 'Sustainability'].includes(currentPage) && (
            <div className="py-20 text-center">
                <h1 className="text-3xl font-bold mb-4">{currentPage} Page</h1>
                <p className="text-gray-500 mb-8">This page is under construction.</p>
                <button onClick={() => navigate('Home')} className="text-primary font-bold hover:underline">Go Home</button>
            </div>
        )}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}