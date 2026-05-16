import { Injectable } from '@nestjs/common';

@Injectable()
export class AudioRepository {
  playMusic(): string {
    return 'La musique est en cours de lecture.';
  }
}
