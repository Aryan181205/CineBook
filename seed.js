const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Movie = require('./models/Movie');
const Show = require('./models/Show');

const movies = [
  {
    title: 'Interstellar Odyssey',
    description: 'A team of astronauts travel through a wormhole near Saturn in search of a new home for humanity as Earth faces an ecological collapse.',
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    language: 'English',
    duration: 169,
    releaseDate: new Date('2024-01-15'),
    rating: 'UA',
    imdbScore: 8.7,
    poster: 'https://picsum.photos/seed/movie1/300/450',
    director: 'Christopher N.',
    cast: [{ name: 'Matthew M.', role: 'Cooper' }, { name: 'Anne H.', role: 'Brand' }]
  },
  {
    title: 'The Dark Conspiracy',
    description: 'A vigilante detective uncovers a massive conspiracy linking the city\'s elite with an underground criminal empire threatening the entire nation.',
    genre: ['Thriller', 'Action', 'Drama'],
    language: 'English',
    duration: 152,
    releaseDate: new Date('2024-02-20'),
    rating: 'A',
    imdbScore: 8.2,
    poster: 'https://picsum.photos/seed/movie2/300/450',
    director: 'David F.',
    cast: [{ name: 'Christian B.', role: 'Detective Kane' }, { name: 'Cate B.', role: 'Inspector Wells' }]
  },
  {
    title: 'Kalki 2898',
    description: 'Set in a dystopian future, the mythological avatar of Kalki descends to Earth to battle the forces of evil threatening to destroy civilization.',
    genre: ['Action', 'Sci-Fi', 'Drama'],
    language: 'Hindi',
    duration: 180,
    releaseDate: new Date('2024-06-27'),
    rating: 'UA',
    imdbScore: 7.8,
    poster: 'https://picsum.photos/seed/movie3/300/450',
    director: 'Nag A.',
    cast: [{ name: 'Prabhas', role: 'Bhairava' }, { name: 'Deepika P.', role: 'SUM-80' }]
  },
  {
    title: 'Laughter Factory',
    description: 'Three college friends accidentally start a viral comedy channel and must navigate fame, friendship and hilarious misadventures to keep their dream alive.',
    genre: ['Comedy', 'Romance'],
    language: 'Hindi',
    duration: 128,
    releaseDate: new Date('2024-03-10'),
    rating: 'U',
    imdbScore: 7.1,
    poster: 'https://picsum.photos/seed/movie4/300/450',
    director: 'Rohit S.',
    cast: [{ name: 'Ayushmann K.', role: 'Rohan' }, { name: 'Kriti S.', role: 'Priya' }]
  },
  {
    title: 'Phantom Protocol',
    description: 'An elite black-ops team is sent on a mission to intercept a rogue AI that has taken control of the world\'s nuclear arsenal.',
    genre: ['Action', 'Thriller', 'Sci-Fi'],
    language: 'English',
    duration: 145,
    releaseDate: new Date('2024-04-05'),
    rating: 'UA',
    imdbScore: 7.5,
    poster: 'https://picsum.photos/seed/movie5/300/450',
    director: 'James C.',
    cast: [{ name: 'Tom C.', role: 'Agent Cole' }, { name: 'Zendaya', role: 'Dr. Nova' }]
  },
  {
    title: 'Whispers in the Dark',
    description: 'A family moves into a centuries-old mansion only to discover it holds a terrifying secret that has haunted every previous occupant.',
    genre: ['Horror', 'Thriller'],
    language: 'English',
    duration: 118,
    releaseDate: new Date('2024-10-31'),
    rating: 'A',
    imdbScore: 7.3,
    poster: 'https://picsum.photos/seed/movie6/300/450',
    director: 'Mike F.',
    cast: [{ name: 'Florence P.', role: 'Sarah' }, { name: 'Ethan H.', role: 'Jack' }]
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if data already exists
    const existingMovies = await Movie.countDocuments();
    const existingUsers = await User.countDocuments();

    if (existingMovies > 0 || existingUsers > 0) {
      console.log('📊 Database already has data. Skipping seed to preserve changes.');
      console.log(`   - ${existingMovies} movies found`);
      console.log(`   - ${existingUsers} users found`);
      process.exit(0);
    }

    console.log('🌱 Database is empty. Starting seed process...');

    // Clear existing data (though it should be empty)
    await Promise.all([User.deleteMany({}), Movie.deleteMany({}), Show.deleteMany({})]);
    console.log('🧹 Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@movieticket.com',
      password: 'admin123',
      role: 'admin',
      phone: '9999999999'
    });

    // Create regular user
    await User.create({
      name: 'John Doe',
      email: 'user@movieticket.com',
      password: 'user1234',
      phone: '9876543210'
    });

    console.log('👤 Users created — Admin: admin@movieticket.com / admin123 | User: user@movieticket.com / user1234');

    // Create movies
    const createdMovies = await Movie.insertMany(movies);
    console.log(`🎬 ${createdMovies.length} movies created`);

    // Create shows for each movie (next 3 days, 3 shows per day)
    const shows = [];
    const times = ['10:00 AM', '02:30 PM', '07:00 PM', '10:30 PM'];
    const screens = ['Screen 1', 'Screen 2', 'Screen 3'];

    for (const movie of createdMovies) {
      for (let dayOffset = 0; dayOffset < 4; dayOffset++) {
        const showDate = new Date();
        showDate.setDate(showDate.getDate() + dayOffset);
        showDate.setHours(0, 0, 0, 0);

        for (let t = 0; t < 3; t++) {
          shows.push({
            movie: movie._id,
            screen: screens[t % 3],
            showDate,
            showTime: times[t],
            pricing: { standard: 150, premium: 250, recliner: 400 }
          });
        }
      }
    }

    for (const showData of shows) {
      await Show.create(showData); // Create one at a time to trigger pre-save hook
    }

    console.log(`🎭 ${shows.length} shows created with auto-generated seats`);
    console.log('\n✅ Database seeded successfully!');
    console.log('📌 Run: cd backend && npm run dev');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

module.exports = { movies };

seed();
