import { AudioRepository } from './audio.repository';
import { GenerateurService } from '../generateur/generateur.service';
export declare class AudioService {
    private readonly audioRepository;
    private readonly generateurService;
    constructor(audioRepository: AudioRepository, generateurService: GenerateurService);
    playMusic(): string;
}
