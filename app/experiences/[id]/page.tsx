import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

type Exp = {
  id: string;
  title: string;
  creator: string;
  players: number;
  rating: number;
  thumbnail: string;
  description: string;
  favorites: number;
  likes: number;
  // placeholder for server info
  server: string;
};

const experienceDetail: Exp = {
  id: '1',
  title: 'Adventure Odyssey',
  creator: 'PixelGames',
  players: 1245,
  rating: 4.5,
  thumbnail: '/exp-big1.jpg',
  description:
    'Embark on an epic adventure across floating islands, solve puzzles, and battle fierce monsters. With thousands of customizable items and a vibrant community, every playthrough is unique.',
  favorites: 342,
  likes: 1287,
  server: 'Official Server',
};

// -------------------------------------------------------------------------

export default function ExperienceDetail() {
  // In a real app we'd read the { id } param and fetch the data.
  // For now we render the static detail.
  const exp = experienceDetail;

  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      {/* ----- Header ------------------------------------------------------- */}
      <header className="border-b border-border bg-background/80 backdrop-blur px-6 py-3 flex items-center justify-between">
        <a href="/discover" className="text-lg font-medium hover:underline">
          ← Back to Discover
        </a>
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

      {/* ----- Hero thumbnail & actions ------------------------------------- */}
      <section className="pt-8 md:pt-12">
        <div className="max-w-7xl mx-auto">
          <img
            src={exp.thumbnail}
            alt={exp.title}
            className="w-full h-64 object-cover rounded-t-lg mb-4"
          />
          <h1 className="text-3xl font-bold mb-2">{exp.title}</h1>
          <p className="text-muted-foreground mb-4">{exp.creator}</p>

          <div className="flex gap-3 mb-6">
            <button
              className="flex-1 bg-primary text-white py-2 rounded hover:bg-primary/90"
            >
              Add to Wishlist
            </button>
            <button
              className="flex-1 bg-white text-primary py-2 rounded border border-primary hover:bg-primary/10"
            >
              Favorite
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="-ml-1 inline w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v2a2 2 0 01-2 2h-5l-5 5V5z"
                />
              </svg>
            </button>
          </div>

          <p className="text-muted-foreground mb-6">{exp.description}</p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div>
              <p className="text-2xl font-bold">{exp.players}</p>
              <p className="text-sm text-muted-foreground">Players</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{exp.favorites}</p>
              <p className="text-sm text-muted-foreground">Favorites</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{exp.likes}</p>
              <p className="text-sm text-muted-foreground">Likes</p>
            </div>
          </div>

          {/* Play button */}
          <div>
            <button
              className="w-full bg-green-600 text-white py-3 rounded font-medium hover:bg-green-700"
            >
              Play Now
            </button>
          </div>
        </div>
      </section>

      {/* ----- Related experiences ------------------------------------------ */}
      <section className="p-4 border-t border-border bg-background/50">
        <h2 className="text-xl font-semibold mb-4">Related Experiences</h2>
        <div className="grid grid-cols-2 gap-4">
          {/* Placeholder cards */}
          {[2, 3, 4].map((id) => (
            <div
              key={id}
              className="border rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src={`/exp-related-${id}.jpg`}
                alt="Related"
                className="w-full h-48 object-cover"
              />
              <div className="p-3">
                <h3 className="font-medium">Experience #{id}</h3>
                <p className="text-sm text-muted-foreground">1.2k players</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}