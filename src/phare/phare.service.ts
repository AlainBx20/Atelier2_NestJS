import { Injectable } from '@nestjs/common';
import { PhareRepository } from './phare.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class PhareService {
  constructor(
    private readonly phareRepository: PhareRepository,
    private readonly generateurService: GenerateurService,
  ) {}

  /**
   * Les phares dépendent du générateur pour leur alimentation électrique.
   */
  turnOnPhare(): string {
    const power = this.generateurService.generatePower();
    const phare = this.phareRepository.turnOn();
    return `${power} → ${phare}`;
  }
}
