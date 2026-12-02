const express = require('express');
const cors = require('cors');
const http = require('http');
const cookieParser = require('cookie-parser');
const config = require('./config/env');
const { AppDataSource } = require('./config/database');
const socket = require('./socket/socket'); 


const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const coordinatorRoutes = require('./routes/coordinatorRoutes');
const orgnanizationRoutes = require('./routes/organizationRoutes');
const volunteerRoutes = require('./routes/volunteerRoutes');
const userRoutes = require('./routes/userRoutes');


const app = express();
const server = http.createServer(app);

// Preserve the request shape used by the routes before Express 5.
app.set('query parser', 'extended');
app.use(express.json());
app.use(cors());


app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  req.body ??= {};
  next();
});

app.use('/auth', authRoutes);
app.use('/profile', profileRoutes );
app.use('/coordinators', coordinatorRoutes);
app.use('/organizations', orgnanizationRoutes);
app.use('/volunteers', volunteerRoutes);
app.use('/users', userRoutes);


AppDataSource.initialize()
  .then(() => {
    console.log('Database connected!');
    socket.init(server, {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    });
    server.listen(config.port, () => {
      console.log(`Server running on http://localhost:${config.port}`);
    });
  })
  .catch((error) => console.error('Database connection error:', error));
