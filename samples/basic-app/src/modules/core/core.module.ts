import { Module } from 'e:/me/Synapse/packages/common';
import { DatabaseService } from './database.service';

@Module({
  providers: [DatabaseService],
  exports: [DatabaseService]
})
export class CoreModule {}
