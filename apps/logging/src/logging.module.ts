import { Module } from '@nestjs/common';
import { LoggingController } from './logging.controller';
import { LoggingService } from './logging.service';
import { MongooseModule } from '@nestjs/mongoose';
import { RiderCordinatesModule } from './rider-cordinates/rider-cordinates.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/27017/logs_db'),
    RiderCordinatesModule,
  ],
  controllers: [LoggingController],
  providers: [LoggingService],
})
export class LoggingModule {}
