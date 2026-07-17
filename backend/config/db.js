// config/db.js — MongoDB Atlas connection via Mongoose

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Mongoose 8 no longer needs useNewUrlParser / useUnifiedTopology flags
    });

    console.log(`✅  MongoDB connected: ${conn.connection.host}`);

    // Graceful shutdown on termination signals
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('🔌  MongoDB connection closed (SIGINT).');
      process.exit(0);
    });

    process.on('SIGTERM', async () => {
      await mongoose.connection.close();
      console.log('🔌  MongoDB connection closed (SIGTERM).');
      process.exit(0);
    });
  } catch (error) {
    console.error(`❌  MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
