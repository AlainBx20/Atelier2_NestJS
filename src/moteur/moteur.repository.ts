import { Injectable } from '@nestjs/common';

@Injectable()
export class MoteurRepository {
  private status: string = 'arrêté';

  start(): string {
    this.status = 'en marche';
    return 'Le moteur a démarré.';
  }

  getStatus(): string {
    return `Statut du moteur : ${this.status}`;
  }
}
