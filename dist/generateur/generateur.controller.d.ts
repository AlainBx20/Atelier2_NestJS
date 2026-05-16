import { GenerateurService } from './generateur.service';
export declare class GenerateurController {
    private readonly generateurService;
    constructor(generateurService: GenerateurService);
    generatePower(): string;
}
