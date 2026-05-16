"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateurService = void 0;
const common_1 = require("@nestjs/common");
const generateur_repository_1 = require("./generateur.repository");
const moteur_service_1 = require("../moteur/moteur.service");
let GenerateurService = class GenerateurService {
    generateurRepository;
    moteurService;
    constructor(generateurRepository, moteurService) {
        this.generateurRepository = generateurRepository;
        this.moteurService = moteurService;
    }
    generatePower() {
        const moteurStatus = this.moteurService.getMoteurStatus();
        const power = this.generateurRepository.generatePower();
        return `${moteurStatus} → ${power}`;
    }
};
exports.GenerateurService = GenerateurService;
exports.GenerateurService = GenerateurService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [generateur_repository_1.GenerateurRepository,
        moteur_service_1.MoteurService])
], GenerateurService);
//# sourceMappingURL=generateur.service.js.map