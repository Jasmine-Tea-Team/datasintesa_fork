import { Module } from '@nestjs/common';
import { RawDataController } from './raw-data.controller';
import { RawDataService } from './raw-data.service';
import { rawDataProviders } from './raw-data.providers';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [RawDataController],
  providers: [
    RawDataService,
    ...rawDataProviders,
  ],
})
export class RawDataModule {}
