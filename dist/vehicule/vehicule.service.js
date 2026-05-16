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
exports.VehiculeService = void 0;
const common_1 = require("@nestjs/common");
const vehicule_repository_1 = require("./vehicule.repository");
const moteur_service_1 = require("../moteur/moteur.service");
const generateur_service_1 = require("../generateur/generateur.service");
const phare_service_1 = require("../phare/phare.service");
const audio_service_1 = require("../audio/audio.service");
let VehiculeService = class VehiculeService {
    vehiculeRepository;
    moteurService;
    generateurService;
    phareService;
    audioService;
    constructor(vehiculeRepository, moteurService, generateurService, phareService, audioService) {
        this.vehiculeRepository = vehiculeRepository;
        this.moteurService = moteurService;
        this.generateurService = generateurService;
        this.phareService = phareService;
        this.audioService = audioService;
    }
    operate() {
        return {
            moteur: this.moteurService.startMoteur(),
            generateur: this.generateurService.generatePower(),
            phare: this.phareService.turnOnPhare(),
            audio: this.audioService.playMusic(),
            vehicule: this.vehiculeRepository.operate(),
        };
    }
};
exports.VehiculeService = VehiculeService;
exports.VehiculeService = VehiculeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vehicule_repository_1.VehiculeRepository,
        moteur_service_1.MoteurService,
        generateur_service_1.GenerateurService,
        phare_service_1.PhareService,
        audio_service_1.AudioService])
], VehiculeService);
//# sourceMappingURL=vehicule.service.js.map