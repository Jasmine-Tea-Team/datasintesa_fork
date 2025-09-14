import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RawDataModule } from './raw-data/raw-data.module';

@Module({
  imports: [  ConfigModule.forRoot({ isGlobal: true }), RawDataModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
