import { Injectable } from '@nestjs/common';

@Injectable()
export class GenerateurRepository {
  generatePower(): string {
    return "L'alternateur génère de l'électricité.";
  }
}
