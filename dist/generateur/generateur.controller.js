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
exports.GenerateurController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const generateur_service_1 = require("./generateur.service");
let GenerateurController = class GenerateurController {
    generateurService;
    constructor(generateurService) {
        this.generateurService = generateurService;
    }
    generatePower() {
        return this.generateurService.generatePower();
    }
};
exports.GenerateurController = GenerateurController;
__decorate([
    (0, common_1.Get)('power'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], GenerateurController.prototype, "generatePower", null);
exports.GenerateurController = GenerateurController = __decorate([
    (0, swagger_1.ApiTags)('generateur'),
    (0, common_1.Controller)('generateur'),
    __metadata("design:paramtypes", [generateur_service_1.GenerateurService])
], GenerateurController);
//# sourceMappingURL=generateur.controller.js.map