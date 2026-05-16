import { MoteurService } from './moteur.service';
export declare class MoteurController {
    private readonly moteurService;
    constructor(moteurService: MoteurService);
    start(): string;
    getStatus(): string;
}
