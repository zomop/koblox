import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

// --- mock data -----------------------------------------------------------
type Exp = {
  id: string;
  title: string;
  creator: string;
  players: number;
  rating: number;
  thumbnail: string;
};

const experiences: Exp[] = [
  {
    id: '1',
    title: 'Adventure Odyssey',
    creator: 'PixelGames',
    players: 1245,
    rating: 4.5,
    thumbnail: '/exp1.jpg',
  },
  {
    id: '2',
    title: 'Sky Builders',
    creator: 'BlockWorks',
    players: 987,
    rating: 4.2,
    thumbnail: '/exp2.jpg',
  },
  {
    id: '3',
    title: 'Retro Racer',
    creator: 'SpeedLabs',
    players: 834,
    rating: 4.0,
    thumbnail: '/exp3.jpg',
  },
  {
    id: '4',
    title: 'Fantasy Realms',
    creator: 'Mythic Studios',
    players: 1520,
    rating: 4.7,
    thumbnail: '/exp4.jpg',
  },
  {
    id: '5',
    title: 'Space Station 101',
    creator: 'Orbit Games',
    players: 672,
    rating: 4.3,
    thumbnail: '/exp5.jpg',
  },
];

// -------------------------------------------------------------------------

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      {/* ----- Header ------------------------------------------------------- */}
      <header className="border-b border-border bg-background/80 backdrop-blur px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="/" className="text-2xl font-bold tracking-tighter">
            KOBLOX
          </a>
          <form
            className="relative flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <input
              type="search"
              placeholder="Search experiences…"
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
        </div>
        <div className="flex items-center gap-4">
          {/* notifications */}
          <button
            aria-label="Notifications"
            className="relative p-2 rounded hover:bg-gray-100"
          >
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

          {/* Kobux balance */}
          <div className="ml-4 flex items-center gap-2 text-sm">
            <span>1,250 K$</span>
          </div>

          {/* User avatar / profile menu */}
          <button
            aria-label="Profile"
            className="relative p-2 rounded hover:bg-gray-100"
          >
            <img
              src="/avatar.png"
              alt="user"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="absolute -top-1 -right-1 bg-green-500 text-xs text-white rounded w-2 h-2"></span>
          </button>
        </div>
      </header>

      {/* ----- Main content ------------------------------------------------- */}
      <div className="p-6 md:p-8 lg:p-12">
        {/* Hero / featured experiences grid */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="group border rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-200"
            >
              <img
                src={exp.thumbnail}
                alt={exp.title}
                className="w-full h-48 object-cover group-hover:opacity-90"
              />
              <div className="p-3">
                <h3 className="font-medium line-clamp-2">{exp.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {exp.players} players • {exp.rating}+ rating • {exp.creator}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Secondary rows: Continue Playing, Recommended, etc. */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Placeholder for "Continue Playing", "Recommended", etc.; each can be a similar grid */}
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <img
                src={`/placeholder-${i + 1}.jpg`}
                alt="experience"
                className="w-full h-48 object-cover"
              />
              <div className="p-3">
                <h3 className="font-medium">Experience #{i + 1}</h3>
                <p className="text-sm text-muted-foreground">1.2k players • 4.5 rating</p>
                <p className="text-xs">Creator Name</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}