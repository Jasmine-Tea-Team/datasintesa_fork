import { Connection } from 'mongoose';
import { RawDataSchema } from './raw-data.schema'; 

export const rawDataProviders = [
  {
    provide: 'RAW_DATA_MODEL',
    useFactory: (connection: Connection) =>
      connection.model('RawData', RawDataSchema),
    inject: ['DATABASE_CONNECTION'],
  },
];
