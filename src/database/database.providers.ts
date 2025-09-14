import * as mongoose from 'mongoose';
import { ConfigService } from '@nestjs/config';

export const databaseProviders = [
  {
    provide: 'DATABASE_CONNECTION',
    inject: [ConfigService],
    useFactory: async (configService: ConfigService): Promise<typeof mongoose> => {
      const uri = configService.get<string>('MONGO_URI') || 'mongodb://localhost:27017/datasintesa';

      // Pasang listener sebelum connect
      mongoose.connection.on('connected', () => {
        console.log('✅ MongoDB connected:', uri);
      });

      mongoose.connection.on('error', (err) => {
        console.error('❌ MongoDB connection error:', err);
      });

      mongoose.connection.on('disconnected', () => {
        console.warn('⚠️ MongoDB disconnected');
      });

      return mongoose.connect(uri);
    },
  },
];
