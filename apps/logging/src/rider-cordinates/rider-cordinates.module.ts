import { Module } from '@nestjs/common';
import { RiderCordinatesController } from './rider-cordinates.controller';
import { RiderCordinatesService } from './rider-cordinates.service';

@Module({
  controllers: [RiderCordinatesController],
  providers: [RiderCordinatesService],
})
export class RiderCordinatesModule {}
