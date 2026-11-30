import { Module } from '@nestjs/common';
import { ExcursionService } from './excursion.service';
import { ExcursionController } from './excursion.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Excursion } from './entities/excursion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Excursion])],
  controllers: [ExcursionController],
  providers: [ExcursionService],
})
export class ExcursionModule {}
