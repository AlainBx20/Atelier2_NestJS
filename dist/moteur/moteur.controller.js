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
exports.MoteurController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const moteur_service_1 = require("./moteur.service");
let MoteurController = class MoteurController {
    moteurService;
    constructor(moteurService) {
        this.moteurService = moteurService;
    }
    start() {
        return this.moteurService.startMoteur();
    }
    getStatus() {
        return this.moteurService.getMoteurStatus();
    }
};
exports.MoteurController = MoteurController;
__decorate([
    (0, common_1.Post)('start'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], MoteurController.prototype, "start", null);
__decorate([
    (0, common_1.Get)('status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], MoteurController.prototype, "getStatus", null);
exports.MoteurController = MoteurController = __decorate([
    (0, swagger_1.ApiTags)('moteur'),
    (0, common_1.Controller)('moteur'),
    __metadata("design:paramtypes", [moteur_service_1.MoteurService])
], MoteurController);
//# sourceMappingURL=moteur.controller.js.map