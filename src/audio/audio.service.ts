import { Injectable } from '@nestjs/common';
import { AudioRepository } from './audio.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class AudioService {
  constructor(
    private readonly audioRepository: AudioRepository,
    private readonly generateurService: GenerateurService,
  ) {}

  /**
   * Le système audio utilise l'électricité fournie par le générateur pour fonctionner.
   */
  playMusic(): string {
    const power = this.generateurService.generatePower();
    const music = this.audioRepository.playMusic();
    return `${power} → ${music}`;
  }
}
