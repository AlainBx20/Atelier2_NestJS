import { MoteurRepository } from './moteur.repository';
export declare class MoteurService {
    private readonly moteurRepository;
    constructor(moteurRepository: MoteurRepository);
    startMoteur(): string;
    getMoteurStatus(): string;
}
