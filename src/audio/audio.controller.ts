import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AudioService } from './audio.service';

@ApiTags('audio')
@Controller('audio')
export class AudioController {
  constructor(private readonly audioService: AudioService) {}

  @Get('play')
  play(): string {
    return this.audioService.playMusic();
  }
}
