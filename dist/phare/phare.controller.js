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
exports.PhareController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const phare_service_1 = require("./phare.service");
let PhareController = class PhareController {
    phareService;
    constructor(phareService) {
        this.phareService = phareService;
    }
    turnOn() {
        return this.phareService.turnOnPhare();
    }
};
exports.PhareController = PhareController;
__decorate([
    (0, common_1.Get)('on'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], PhareController.prototype, "turnOn", null);
exports.PhareController = PhareController = __decorate([
    (0, swagger_1.ApiTags)('phare'),
    (0, common_1.Controller)('phare'),
    __metadata("design:paramtypes", [phare_service_1.PhareService])
], PhareController);
//# sourceMappingURL=phare.controller.js.map