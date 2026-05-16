import { GenerateurRepository } from './generateur.repository';
import { MoteurService } from '../moteur/moteur.service';
export declare class GenerateurService {
    private readonly generateurRepository;
    private readonly moteurService;
    constructor(generateurRepository: GenerateurRepository, moteurService: MoteurService);
    generatePower(): string;
}
