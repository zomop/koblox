import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

type Item = {
  id: string;
  name: string;
  creator: string;
  price: string; // e.g. "250 K$"
  thumbnail: string;
  type: 'clothing' | 'accessory' | 'bundle';
};

const items: Item[] = [
  {
    id: '1',
    name: 'Cyber Jacket',
    creator: 'StyleLab',
    price: '250 K$',
    thumbnail: '/item1.jpg',
    type: 'clothing',
  },
  {
    id: '2',
    name: 'Neon Helmet',
    creator: 'FutureGear',
    price: '300 K$',
    thumbnail: '/item2.jpg',
    type: 'accessory',
  },
  {
    id: '3',
    name: 'Royal Cape',
    creator: 'KingdomDesigns',
    price: '500 K$',
    thumbnail: '/item3.jpg',
    type: 'clothing',
  },
  {
    id: '4',
    name: 'Pixel Wings',
    creator: 'ByteArts',
    price: '400 K$',
    thumbnail: '/item4.jpg',
    type: 'accessory',
  },
  {
    id: '5',
    name: 'Gold Bundle',
    creator: 'PremiumPack',
    price: '1,200 K$',
    thumbnail: '/item5.jpg',
    type: 'bundle',
  },
  {
    id: '6',
    name: 'Retro Shirt',
    creator: 'VintageCo',
    price: '150 K$',
    thumbnail: '/item6.jpg',
    type: 'clothing',
  },
  {
    id: '7',
    name: 'Star Mask',
    creator: 'CosmicStyles',
    price: '350 K$',
    thumbnail: '/item7.jpg',
    type: 'accessory',
  },
  {
    id: '8',
    name: 'Emote Pack',
    creator: 'FunGames',
    price: '600 K$',
    thumbnail: '/item8.jpg',
    type: 'bundle',
  },
];

// -------------------------------------------------------------------------

export default function Marketplace() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      {/* ----- Header ------------------------------------------------------- */}
      <header className="border-b border-border bg-background/80 backdrop-blur px-6 py-3 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold tracking-tighter">KOBLOX</a>
        <form
          className="relative flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <input
            type="search"
            placeholder="Search items…"
            className="w-full outline-none bg-transparent"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </form>
        <div className="flex items-center gap-4">
          <button aria-label="Notifications" className="relative p-2 rounded hover:bg-gray-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v8.159m0 0h2m-2 0h2m-7-7h14a2 2 0 002-2v-4.586a2 2 0 00-2-2H9a2 2 0 00-2 2v4.586a2 2 0 002 2z"
              />
            </svg>
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white rounded w-2 h-2"></span>
          </button>
          <div className="ml-4 flex items-center gap-2 text-sm">
            <span>1,250 K$</span>
          </div>
          <button aria-label="Profile" className="relative p-2 rounded hover:bg-gray-100">
            <img
              src="/avatar.png"
              alt="user"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="absolute -top-1 -right-1 bg-green-500 text-xs text-white rounded w-2 h-2"></span>
          </button>
        </div>
      </header>

      {/* ----- Filters & sort ----------------------------------------------- */}
      <section className="p-4 border-b border-border bg-background/50">
        <div className="flex flex-wrap gap-2">
          <button className="inline-flex items-center gap-1 rounded border border-border px-3 py-1 text-sm hover:bg-primary/10">All</button>
          <button className="inline-flex items-center gap-1 rounded border border-border px-3 py-1 text-sm hover:bg-primary/10">Clothing</button>
          <button className="inline-flex items-center gap-1 rounded border border-border px-3 py-1 text-sm hover:bg-primary/10">Accessories</button>
          <button className="inline-flex items-center gap-1 rounded border border-border px-3 py-1 text-sm hover:bg-primary/10">Bundles</button>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm">Sort:</span>
            <select
              className="rounded border border-border px-2 py-1 bg-transparent text-sm"
            >
              <option>Price low</option>
              <option>Price high</option>
              <option>Newest</option>
            </select>
          </div>
        </div>
      </section>

      {/* ----- Grid of items ------------------------------------------------ */}
      <section className="p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-200"
            >
              <img
                src={item.thumbnail}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-3">
                <h3 className="font-medium line-clamp-2">{item.name}</h3>
                <p className="text-xs text-muted-foreground mb-1">{item.creator}</p>
                <p className="font-semibold">{item.price}</p>
                <button
                  className="mt-2 w-full py-1 bg-primary/10 text-primary rounded text-sm"
                >
                  Favorite
                </button>
                <button
                  className="mt-1 w-full py-1 bg-primary text-white rounded text-sm hover:bg-primary/90"
                >
                  Buy
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}