import { Module } from 'e:/me/Synapse/packages/common';
import { UserProfileService } from './user-profile.service';

@Module({
  providers: [UserProfileService],
  exports: [UserProfileService]
})
export class UserModule {}
