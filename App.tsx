import React from 'react';
import { Page, Post, Comment, Product, Memorial } from '../types';
import Header from './BottomNav';
import { GoogleGenAI, Chat } from '@google/genai';
import {
  CalendarIcon, PawIcon, LocationPinIcon, HeartIcon, InfoIcon, UsersIcon, CheckCircleIcon, DiamondIcon, UrnIcon, CandleIcon,
  ShoppingCartIcon, SearchIcon, PlusIcon, ChevronRightIcon, CreditCardIcon, ClockIcon, RefreshCwIcon, StoreIcon, FileTextIcon,
  BriefcaseIcon, BellIcon, SettingsIcon, GridIcon, LogOutIcon, ImageIcon, XIcon, TagIcon, SparklesIcon, EllipsisHorizontalIcon,
  ArrowLeftIcon, MessageCircleIcon, ShareIcon, SendIcon, HomeIcon
} from './Icons';

// Page Components defined in the same file to keep file count low.

const LoginPage: React.FC<{ onLogin: (asGuest: boolean) => void }> = ({ onLogin }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-fuchsia-50 to-white flex items-center justify-center p-4 font-sans">
            <div className="max-w-md w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 space-y-8">
                <div className="text-center">
                    <PawIcon className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-gray-900">Cherish Every Moment</h2>
                    <p className="mt-2 text-gray-600">Sign in to continue to your memorial space.</p>
                </div>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(false); }}>
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                        <input id="email" name="email" type="email" autoComplete="email" required defaultValue="jessica.smith@example.com" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
                    </div>
                    <div>
                        <label htmlFor="password"className="text-sm font-medium text-gray-700">Password</label>
                        <input id="password" name="password" type="password" autoComplete="current-password" required defaultValue="password123" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
                    </div>
                    <div>
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors">
                            Sign In
                        </button>
                    </div>
                </form>
                <div className="text-center">
                    <button onClick={() => onLogin(true)} className="font-medium text-sm text-purple-600 hover:text-purple-500">
                        Continue as Guest
                    </button>
                </div>
            </div>
        </div>
    );
};

const HomePage: React.FC<{ setActivePage: (page: Page) => void }> = ({ setActivePage }) => {
  const [activeTab, setActiveTab] = React.useState('Nearby Stores');

  const features = [
    { icon: <LocationPinIcon className="w-7 h-7 text-purple-500"/>, label: 'Store Booking', desc: 'Find nearby locations', page: 'Services' as Page },
    { icon: <HeartIcon className="w-7 h-7 text-red-400"/>, label: 'Memorials', desc: 'Custom keepsakes', page: 'Memorials' as Page },
    { icon: <InfoIcon className="w-7 h-7 text-sky-500"/>, label: 'About Us', desc: 'Trusted nationwide', page: 'AboutUs' as Page },
    { icon: <UsersIcon className="w-7 h-7 text-orange-500"/>, label: 'Partnerships', desc: 'Business collaboration', page: 'Home' as Page }
  ];

  const stores = [
      {
          name: "Main Store (总店)",
          address: "江苏省苏州市工业园区独墅湖科教创新区仁爱路111号",
      },
      {
          name: "Branch (分店)",
          address: "中国江苏省苏州市太仓市太仓大道111号",
      }
  ];

  return (
    <div>
      <div className="p-6 md:p-10 bg-gradient-to-b from-purple-200 via-fuchsia-100 to-transparent rounded-lg">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Pet Memorial Services</h1>
        <p className="text-gray-500 mt-2">Honoring the unconditional love they gave us</p>
      </div>

      <div className="px-4 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button 
            onClick={() => setActivePage('Services')}
            className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg shadow-purple-100/50 flex flex-col items-center text-center cursor-pointer transition-transform duration-200 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75">
            <div className="bg-blue-100 text-blue-500 rounded-xl p-3">
              <CalendarIcon className="w-10 h-10" />
            </div>
            <h3 className="font-bold text-lg mt-4 text-gray-800">Quick Booking</h3>
            <p className="text-sm text-gray-500 mt-1">Free pet pickup service</p>
          </button>
          <button 
            onClick={() => setActivePage('Services')}
            className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg shadow-fuchsia-100/50 flex flex-col items-center text-center cursor-pointer transition-transform duration-200 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75">
            <div className="bg-green-100 text-green-500 rounded-xl p-3">
              <PawIcon className="w-10 h-10" />
            </div>
            <h3 className="font-bold text-lg mt-4 text-gray-800">Afterlife Process</h3>
            <p className="text-sm text-gray-500 mt-1">Detailed service guide</p>
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md mt-6">
          <div className="flex justify-around">
            {features.map(item => (
              <button key={item.label} onClick={() => setActivePage(item.page)} className="flex flex-col items-center text-center w-1/4 px-2 rounded-lg hover:bg-gray-100 py-2 transition-colors">
                <div className="p-3 bg-gray-100 rounded-full">{item.icon}</div>
                <p className="text-sm font-semibold mt-2 text-gray-700">{item.label}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md mt-6 text-center bg-fuchsia-50">
          <h3 className="font-bold text-xl text-gray-800">Share & Get Rewards</h3>
          <p className="text-gray-500 mt-1">Nationwide pet cremation service • Years of expertise</p>
          <button className="bg-purple-500 text-white font-semibold py-2 px-8 rounded-full mt-4">Learn More</button>
        </div>

        <div className="mt-6">
          <div className="flex border-b">
            <button onClick={() => setActiveTab('Nearby Stores')} className={`py-2 px-4 font-semibold ${activeTab === 'Nearby Stores' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500'}`}>Nearby Stores</button>
            <button onClick={() => setActiveTab('Reviews')} className={`py-2 px-4 font-semibold ${activeTab === 'Reviews' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500'}`}>Reviews</button>
          </div>
           {activeTab === 'Nearby Stores' && (
              <div className="bg-white p-6 rounded-b-2xl rounded-r-2xl space-y-4">
                {stores.map((store, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-start">
                      <LocationPinIcon className="w-6 h-6 text-purple-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-gray-800">{store.name}</p>
                        <p className="text-sm text-gray-600">{store.address}</p>
                      </div>
                    </div>
                    <button onClick={() => setActivePage('Services')} className="ml-4 bg-purple-100 text-purple-700 font-semibold py-2 px-4 rounded-lg text-sm whitespace-nowrap hover:bg-purple-200 transition-colors">
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'Reviews' && (
                <div className="bg-white p-6 rounded-b-2xl rounded-r-2xl text-center text-gray-500">
                    <p>Reviews will be shown here.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

const ServicesPage: React.FC = () => {
    const services = [
        {
            title: "Basic Farewell",
            price: "120",
            petSize: "For small pets",
            features: ["Individual cremation service", "Urn bag included", "Memorial certificate", "24-hour pickup service", "Basic farewell ceremony"],
            popular: false
        },
        {
            title: "Premium Memorial",
            price: "280",
            petSize: "For small to medium pets",
            features: ["Individual cremation service", "Premium urn", "Memorial certificate & photo", "24-hour pickup service", "Warm farewell ceremony", "Fur keepsake creation", "Online memorial space"],
            popular: true
        },
        {
            title: "Eternal Tribute",
            price: "580",
            petSize: "For small, medium & large pets",
            features: ["VIP cremation service", "Premium custom urn", "Professional photo album", "24-hour dedicated pickup", "Private farewell ceremony", "Multiple fur keepsakes", "Permanent online memorial", "Bone & diamond customization", "Grief counseling support"],
            popular: false
        }
    ];

    return (
        <div>
            <div className="text-center p-6">
                <h1 className="text-3xl font-bold text-gray-800">Pet Funeral Services</h1>
                <p className="text-gray-500 mt-2 max-w-lg mx-auto">With love and respect, giving your beloved companion their final journey</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
                {services.map(service => (
                    <div key={service.title} className={`bg-white p-6 rounded-2xl shadow-lg relative flex flex-col ${service.popular ? 'border-2 border-purple-400' : ''}`}>
                        {service.popular && <span className="absolute top-0 -mt-3 left-1/2 -translate-x-1/2 bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>}
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-gray-800">{service.title}</h2>
                            <p className="text-sm text-gray-500 mt-1">{service.petSize}</p>
                            <p className="text-4xl font-bold text-purple-600 my-2">${service.price} <span className="text-lg font-normal text-gray-500">from</span></p>
                        </div>
                        <ul className="space-y-3 mt-4 flex-grow">
                            {service.features.map(feature => (
                                <li key={feature} className="flex items-center text-gray-600">
                                    <CheckCircleIcon className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0"/>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <button className={`w-full mt-6 py-3 rounded-xl font-semibold text-center ${service.popular ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                            Select This Service
                        </button>
                    </div>
                ))}
            </div>
            
            <div className="mt-12">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">Service Commitment</h2>
                <ul className="space-y-3 text-gray-600 list-disc list-inside text-center max-w-md mx-auto">
                  <li>We provide 24/7 service, responding to your needs promptly</li>
                  <li>All service processes are transparent and open, giving you peace of mind</li>
                  <li>Our professional team treats every departed pet with the utmost respect and care</li>
                </ul>
              </div>
            </div>
        </div>
    );
};


const ShopPage: React.FC<{
    onAddToCart: (product: Product) => void;
    cart: Product[];
    isCartOpen: boolean;
    setIsCartOpen: (isOpen: boolean) => void;
}> = ({ onAddToCart, cart, isCartOpen, setIsCartOpen }) => {
    
    const products: Product[] = [
        {
            id: 1,
            icon: <DiamondIcon className="w-8 h-8 text-cyan-500" />,
            name: "Pet Ashes Necklace (Glass Pendant)",
            desc: "Beautiful glass pendant to keep your pet close",
            price: 65,
            tag: "Memorial",
            tagColor: "bg-blue-100 text-blue-600"
        },
        {
            id: 2,
            icon: <UrnIcon className="w-8 h-8 text-orange-500" />,
            name: "Scented Urn with Dried Flowers",
            desc: "Elegant urn with aromatic dried flowers",
            price: 95,
            tag: "Memorial",
            tagColor: "bg-blue-100 text-blue-600"
        },
        {
            id: 3,
            icon: <CandleIcon className="w-8 h-8 text-yellow-500" />,
            name: "Cremation Service Package",
            desc: "Complete cremation with memorial ceremony",
            price: 280,
            tag: "Service",
            tagColor: "bg-green-100 text-green-600"
        }
    ];

    const cartTotal = cart.reduce((total, item) => total + item.price, 0);

    return (
        <div className="relative">
             <div className="text-center p-6">
                <h1 className="text-3xl font-bold text-gray-800">Memorial Shop</h1>
                <p className="text-gray-500 mt-2">Cherish precious memories with our curated products</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
                {products.map(product => (
                    <div key={product.id} className="bg-white p-4 rounded-2xl shadow-lg flex flex-col">
                        <div className="p-4 bg-gray-100 rounded-xl self-center">
                           {product.icon}
                        </div>
                        <div className="flex-grow pt-4 flex flex-col">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-gray-800 leading-tight">{product.name}</h3>
                                <span className={`text-xs font-semibold px-2 py-1 rounded-md ${product.tagColor} whitespace-nowrap`}>{product.tag}</span>
                            </div>
                            <p className="text-sm text-gray-500 my-2 flex-grow">{product.desc}</p>
                            <p className="text-lg font-bold text-purple-600">${product.price}</p>
                            <button 
                                onClick={() => onAddToCart(product)}
                                className="w-full mt-3 py-2 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm flex items-center justify-center transition-colors hover:bg-purple-100 hover:text-purple-700"
                            >
                                <ShoppingCartIcon className="w-4 h-4 mr-2" />
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {isCartOpen && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsCartOpen(false)}></div>
            )}
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center p-4 border-b">
                        <h2 className="text-xl font-bold">Your Cart</h2>
                        <button onClick={() => setIsCartOpen(false)}>
                            <XIcon className="w-6 h-6 text-gray-500" />
                        </button>
                    </div>
                    {cart.length === 0 ? (
                        <p className="text-gray-500 text-center py-8 flex-grow flex items-center justify-center">Your cart is empty.</p>
                    ) : (
                        <div className="p-4 space-y-3 flex-grow overflow-y-auto">
                            {cart.map((item, index) => (
                                <div key={`${item.id}-${index}`} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold">{item.name}</p>
                                        <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    {cart.length > 0 && (
                        <div className="p-4 border-t">
                            <div className="flex justify-between items-center font-bold text-lg">
                                <span>Total</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <button className="w-full mt-4 bg-purple-600 text-white font-bold py-3 rounded-xl">
                                Checkout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


const CommunityPage: React.FC<{
    setActivePage: (page: Page) => void;
    posts: Post[];
    onPostSelect: (post: Post) => void;
}> = ({ setActivePage, posts, onPostSelect }) => {
    const [activeTab, setActiveTab] = React.useState('Discover');

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                 <div className="flex space-x-2 md:space-x-6 border-b">
                    {['Follow', 'Discover', 'Nearby'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`text-lg font-bold pb-2 transition-colors duration-200 ${activeTab === tab ? 'text-gray-900 border-b-2 border-purple-600' : 'text-gray-400'}`}>{tab}</button>
                    ))}
                </div>
                 <button onClick={() => setActivePage('Upload')} className="bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    New Post
                </button>
            </div>
            
            <main className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {posts.map((post) => (
                    <div key={post.id} onClick={() => onPostSelect(post)} className="bg-white rounded-xl flex flex-col overflow-hidden shadow-lg cursor-pointer transition-transform hover:scale-105 duration-200">
                        {post.image ? (
                           <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                        ) : (
                           <div className="text-5xl text-center flex-grow flex items-center justify-center p-4 h-48 bg-fuchsia-50">{post.emoji}</div>
                        )}
                        <div className="p-3 flex flex-col flex-grow justify-end">
                            <p className="font-semibold text-gray-800 line-clamp-2">{post.title}</p>
                            <div className="flex justify-between items-center mt-2">
                                <div className="flex items-center">
                                    <img src={post.avatar} alt={post.user} className="w-6 h-6 rounded-full mr-2" />
                                    <span className="text-sm text-gray-500 truncate">{post.user}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-500">
                                    <HeartIcon className="w-4 h-4 mr-1" />
                                    <span>{post.likes}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
};

const ProfilePage: React.FC<{ 
    setActivePage: (page: Page) => void;
    user: { name: string; id: string; avatar: string; };
}> = ({ setActivePage, user }) => {
    const orderIcons = [
        { icon: <CreditCardIcon />, label: "Pending Payment" },
        { icon: <ClockIcon />, label: "In Service" },
        { icon: <CheckCircleIcon />, label: "Pending Confirm" },
        { icon: <RefreshCwIcon />, label: "Returns/After-sales" },
    ];
    const managementIcons = [
        { icon: <StoreIcon />, label: "Open Store" },
        { icon: <FileTextIcon />, label: "Invoices" },
        { icon: <BriefcaseIcon />, label: "Job Opportunities" },
        { icon: <BellIcon />, label: "Notifications" },
        { icon: <PawIcon />, label: "Pet Memorial Credentials" },
        { icon: <SettingsIcon />, label: "Settings" },
        { icon: <GridIcon />, label: "Apply to Join" },
        { icon: <LogOutIcon />, label: "Sign Out" },
    ];

    return (
        <div>
            <div className="p-6 bg-white rounded-lg shadow-md">
                <div className="flex items-center">
                    <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full mr-6" />
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                        <p className="text-gray-500">User ID: {user.id}</p>
                    </div>
                </div>
            </div>

            <div className="mt-6 bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">My Orders</h3>
                    <a href="#" className="text-sm text-gray-500 flex items-center">View All <ChevronRightIcon className="w-4 h-4" /></a>
                </div>
                <div className="flex justify-around mt-4">
                    {orderIcons.map(item => (
                        <button key={item.label} className="flex flex-col items-center space-y-2 text-gray-600 hover:text-purple-600">
                            <span className="text-3xl">{item.icon}</span>
                            <span className="text-xs font-medium">{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-6 bg-white rounded-lg shadow-md p-6">
                 <h3 className="text-lg font-bold text-gray-800 mb-4">Account Management</h3>
                 <div className="grid grid-cols-4 gap-y-6">
                     {managementIcons.map(item => (
                         <button key={item.label} className="flex flex-col items-center space-y-2 text-gray-600 hover:text-purple-600">
                             <span className="text-2xl">{item.icon}</span>
                             <span className="text-xs font-medium text-center">{item.label}</span>
                         </button>
                     ))}
                 </div>
            </div>
        </div>
    );
};

const AboutUsPage: React.FC = () => (
    <div className="p-4 md:p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="text-center">
                <PawIcon className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">About Our Service</h1>
                <p className="mt-4 text-gray-600">
                    With compassion and respect, we help you honor the memory of your beloved companion.
                </p>
            </div>
            <div className="mt-8 text-gray-700 leading-relaxed space-y-4">
                <p>
                    Losing a pet is a deeply emotional experience. At Pet Memorial Services, we understand the profound bond you share with your furry, feathered, or scaled family members. Our mission is to provide a compassionate, respectful, and professional service to help you honor their memory.
                </p>
                <p>
                    Founded by a team of veterinary professionals and animal lovers, we saw a need for a more personal and caring approach to pet aftercare. We offer a range of services from individual cremation to personalized memorial products, ensuring your pet's final farewell is as unique as they were.
                </p>
                <p>
                    We are committed to transparency, empathy, and excellence. Our state-of-the-art facilities and dedicated staff are here to support you through every step of this difficult time. Thank you for trusting us to care for your cherished friend.
                </p>
            </div>
        </div>
    </div>
);


const MemorialsPage: React.FC<{ 
    memorials: Memorial[], 
    onSelectMemorial: (memorial: Memorial) => void, 
    setActivePage: (page: Page) => void 
}> = ({ memorials, onSelectMemorial, setActivePage }) => {
    return (
        <div>
            <div className="flex justify-between items-center p-6">
                <h1 className="text-3xl font-bold text-gray-800">Online Memorials</h1>
                <button onClick={() => setActivePage('CreateMemorial')} className="bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Create Memorial
                </button>
            </div>
            {memorials.length === 0 ? (
                <p className="text-center text-gray-500 mt-8">No memorials yet. Create one to honor your pet.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                    {memorials.map(memorial => (
                        <div key={memorial.id} onClick={() => onSelectMemorial(memorial)} className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transition-transform hover:scale-105 duration-200">
                            <img src={memorial.petAvatar} alt={memorial.petName} className="w-full h-56 object-cover" />
                            <div className="p-4">
                                <h3 className="text-xl font-bold text-gray-800">{memorial.petName}</h3>
                                <p className="text-sm text-gray-500">In loving memory</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const MemorialDetailPage: React.FC<{ memorial: Memorial, onBack: () => void }> = ({ memorial, onBack }) => {
    return (
        <div className="p-4 md:p-6 bg-white rounded-2xl shadow-lg">
            <button onClick={onBack} className="flex items-center text-purple-600 font-semibold mb-4">
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Back to Memorials
            </button>
            <div className="text-center">
                <img src={memorial.petAvatar} alt={memorial.petName} className="w-40 h-40 rounded-full mx-auto object-cover shadow-lg border-4 border-white" />
                <h1 className="text-4xl font-bold mt-4">{memorial.petName}</h1>
            </div>
            <div className="mt-8 space-y-2 text-center max-w-2xl mx-auto">
                <p><span className="font-semibold">Birthday:</span> {memorial.birthday}</p>
                <p><span className="font-semibold">Adoption Day:</span> {memorial.adoptionDay}</p>
                <p><span className="font-semibold">Favorite Toys:</span> {memorial.favoriteToys}</p>
            </div>
            <div className="mt-8 border-t pt-8">
                <h2 className="text-2xl font-bold text-center mb-4">Our Story</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap max-w-3xl mx-auto">{memorial.stories}</p>
            </div>
             <div className="mt-8 border-t pt-8">
                <h2 className="text-2xl font-bold text-center mb-4">Photo Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {memorial.photos.map((photo, index) => (
                        <img key={index} src={photo} alt={`${memorial.petName} photo ${index + 1}`} className="rounded-lg object-cover w-full h-40" />
                    ))}
                </div>
            </div>
        </div>
    );
};

const CreateMemorialPage: React.FC<{ onBack: () => void, onAddMemorial: (memorial: Memorial) => void }> = ({ onBack, onAddMemorial }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // For simplicity, we'll add a static memorial.
        // In a real app, this would come from form state.
        const newMemorial: Memorial = {
            id: Date.now(),
            petName: "Fluffy",
            petAvatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400",
            birthday: "2018-01-01",
            adoptionDay: "2018-03-15",
            favoriteToys: "Feather wand, catnip mice",
            stories: "Fluffy was the sweetest cat with the loudest purr. She loved sunbathing and taking long naps in cardboard boxes.",
            photos: ["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400"]
        };
        onAddMemorial(newMemorial);
    };

    return (
        <div className="p-4 md:p-6 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto">
            <button onClick={onBack} className="flex items-center text-purple-600 font-semibold mb-4">
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Back to Memorials
            </button>
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Create a New Memorial</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Simplified form for demo purposes */}
                <div>
                    <label className="block font-semibold">Pet's Name</label>
                    <input type="text" defaultValue="Fluffy" className="w-full mt-1 p-2 border rounded-md" />
                </div>
                 <div>
                    <label className="block font-semibold">A short story</label>
                    <textarea defaultValue="Fluffy was the sweetest cat..." className="w-full mt-1 p-2 border rounded-md h-24" />
                </div>
                <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 rounded-xl">
                    Create Memorial
                </button>
            </form>
        </div>
    );
};

const App: React.FC = () => {
    const [loggedIn, setLoggedIn] = React.useState(false);
    const [user, setUser] = React.useState({ name: 'Jessica Smith', id: '12345', avatar: 'https://i.pravatar.cc/150?u=jessica' });
    const [activePage, setActivePage] = React.useState<Page>('Home');
    const [cart, setCart] = React.useState<Product[]>([]);
    const [isCartOpen, setIsCartOpen] = React.useState(false);
    const [posts, setPosts] = React.useState<Post[]>([
        { id: 1, emoji: '🐾', title: "Missing my best friend today. The house feels so empty without you.", user: "Sarah", likes: 25, avatar: "https://i.pravatar.cc/150?u=sarah", comments: [], image: null },
        { id: 2, emoji: '🐶', image: 'https://images.unsplash.com/photo-1583511655826-05700d52f4d9?q=80&w=400', title: "Found this old photo of Max. Such a happy boy.", user: "David", likes: 42, avatar: "https://i.pravatar.cc/150?u=david", comments: [] },
        { id: 3, emoji: '❤️', title: "It's been a year since we said goodbye to Luna. We miss her purrs every day.", user: "Emily", likes: 18, avatar: "https://i.pravatar.cc/150?u=emily", comments: [], image: null },
        { id: 4, emoji: '🕯️', image: 'https://images.unsplash.com/photo-1598875704236-c088c242194b?q=80&w=400', title: "Just set up a small memorial for Rocky. Helps to have a place to remember him.", user: "Mike", likes: 31, avatar: "https://i.pravatar.cc/150?u=mike", comments: [] },
    ]);
    const [selectedPost, setSelectedPost] = React.useState<Post | null>(null);
    const [memorials, setMemorials] = React.useState<Memorial[]>([
    {
        id: 1,
        petName: "Buddy",
        petAvatar: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?q=80&w=400",
        birthday: "2010-05-15",
        adoptionDay: "2010-08-20",
        favoriteToys: "Squeaky squirrel, tennis ball",
        stories: "Buddy loved chasing squirrels in the park and cuddling on the couch during movie nights. He was the best boy, and his memory will forever be in our hearts. We miss his happy barks and wagging tail every single day.",
        photos: [
            "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?q=80&w=400",
            "https://images.unsplash.com/photo-1574158622682-e40e6984100d?q=80&w=400"
        ]
    },
    {
        id: 2,
        petName: "Mittens",
        petAvatar: "https://images.unsplash.com/photo-1548546738-8509cb246ed3?q=80&w=400",
        birthday: "2015-09-10",
        adoptionDay: "2015-11-01",
        favoriteToys: "Laser pointer, crinkle balls",
        stories: "Mittens was a majestic cat with a gentle soul. She had a knack for finding the warmest sunbeam in the house. Her soft purrs were the most comforting sound. We will always cherish the time we had with her.",
        photos: [
            "https://images.unsplash.com/photo-1548546738-8509cb246ed3?q=80&w=400",
            "https://images.unsplash.com/photo-1570824104453-508955ab713e?q=80&w=400"
        ]
    }
]);
    const [selectedMemorial, setSelectedMemorial] = React.useState<Memorial | null>(null);

    const handleLogin = (asGuest: boolean) => {
        if (asGuest) {
            setUser({ name: 'Guest', id: '00000', avatar: 'https://i.pravatar.cc/150?u=guest' });
        }
        setLoggedIn(true);
    };

    const handleAddToCart = (product: Product) => {
        setCart([...cart, product]);
        setIsCartOpen(true);
    };

    const handlePostSelect = (post: Post) => {
        setSelectedPost(post);
        setActivePage('PostDetail');
    }

    const handleMemorialSelect = (memorial: Memorial) => {
        setSelectedMemorial(memorial);
        setActivePage('MemorialDetail');
    };

    const handleAddMemorial = (newMemorial: Memorial) => {
        setMemorials(prev => [...prev, newMemorial]);
        setActivePage('Memorials');
    };
    
    const renderPage = () => {
        switch (activePage) {
            case 'Home':
                return <HomePage setActivePage={setActivePage} />;
            case 'Services':
                return <ServicesPage />;
            case 'Shop':
                return <ShopPage onAddToCart={handleAddToCart} cart={cart} isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen}/>;
            case 'Community':
                return <CommunityPage setActivePage={setActivePage} posts={posts} onPostSelect={handlePostSelect}/>;
            case 'Profile':
                return <ProfilePage setActivePage={setActivePage} user={user} />;
            case 'AboutUs':
                return <AboutUsPage />;
            case 'Memorials':
                return <MemorialsPage memorials={memorials} onSelectMemorial={handleMemorialSelect} setActivePage={setActivePage} />;
            case 'MemorialDetail':
                if (!selectedMemorial) {
                    setActivePage('Memorials');
                    return null;
                }
                return <MemorialDetailPage memorial={selectedMemorial} onBack={() => setActivePage('Memorials')} />;
            case 'CreateMemorial':
                return <CreateMemorialPage onBack={() => setActivePage('Memorials')} onAddMemorial={handleAddMemorial} />;
            default:
                return <HomePage setActivePage={setActivePage} />;
        }
    };
    
    if (!loggedIn) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div className="font-sans antialiased text-gray-800">
            <Header activePage={activePage} setActivePage={setActivePage} cartItemCount={cart.length} onCartClick={() => setIsCartOpen(true)}/>
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {renderPage()}
            </main>
        </div>
    );
};

export default App;
