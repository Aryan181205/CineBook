const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/movies',   require('./routes/movies'));
app.use('/api/shows',    require('./routes/shows'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/admin',    require('./routes/admin'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'Server is running' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Seed function (only if database is empty)
const seedIfEmpty = async () => {
  try {
    const User = require('./models/User');
    const Movie = require('./models/Movie');
    const Show = require('./models/Show');

    const existingMovies = await Movie.countDocuments();
    const existingUsers = await User.countDocuments();

    if (existingMovies === 0 && existingUsers === 0) {
      console.log('🌱 Database is empty. Running initial seed...');

      // Seed data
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

      // Create admin user
      await User.create({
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
      console.log('✅ Initial database seeding completed!');
    } else {
      console.log('📊 Database already has data. Skipping initial seed.');
    }
  } catch (err) {
    console.error('❌ Initial seed error:', err.message);
  }
};

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ MongoDB Connected');
    await seedIfEmpty();
    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

module.exports = app;
