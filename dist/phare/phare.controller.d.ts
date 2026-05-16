import { PhareService } from './phare.service';
export declare class PhareController {
    private readonly phareService;
    constructor(phareService: PhareService);
    turnOn(): string;
}
