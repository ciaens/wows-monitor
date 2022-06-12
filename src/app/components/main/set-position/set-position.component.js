"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetPositionComponent = exports.WindowStateFormGroup = void 0;
var core_1 = require("@angular/core");
var electron_service_1 = require("@interfaces/electron.service");
var framework_1 = require("@stewie/framework");
var dynamicdialog_1 = require("primeng/dynamicdialog");
var operators_1 = require("rxjs/operators");
var WindowStateFormGroup = /** @class */ (function (_super) {
    __extends(WindowStateFormGroup, _super);
    function WindowStateFormGroup(model, validatorOrOpts, asyncValidator, validatorGetter) {
        var _this = _super.call(this, model !== null && model !== void 0 ? model : {}, {}, validatorOrOpts, asyncValidator, validatorGetter) || this;
        if (model.maximized) {
            _this.disable();
        }
        return _this;
    }
    WindowStateFormGroup.prototype.addControls = function (model) {
        this.addControl('x', new framework_1.FormControl(model.x));
        this.addControl('y', new framework_1.FormControl(model.y));
        this.addControl('width', new framework_1.FormControl(model.width));
        this.addControl('height', new framework_1.FormControl(model.height));
    };
    Object.defineProperty(WindowStateFormGroup.prototype, "x", {
        get: function () {
            return this.controls.x;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(WindowStateFormGroup.prototype, "y", {
        get: function () {
            return this.controls.y;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(WindowStateFormGroup.prototype, "width", {
        get: function () {
            return this.controls.width;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(WindowStateFormGroup.prototype, "height", {
        get: function () {
            return this.controls.height;
        },
        enumerable: false,
        configurable: true
    });
    return WindowStateFormGroup;
}(framework_1.FormGroup));
exports.WindowStateFormGroup = WindowStateFormGroup;
var SetPositionComponent = /** @class */ (function () {
    function SetPositionComponent(ref, config, base, electronService) {
        var _this = this;
        this.ref = ref;
        this.config = config;
        this.base = base;
        this.electronService = electronService;
        this.form = new WindowStateFormGroup(config.data);
        this.form.valueChanges.pipe(this.base.untilDestroy(), (0, operators_1.debounceTime)(150), (0, operators_1.distinctUntilChanged)()).subscribe(function (state) {
            _this.electronService.ipcRenderer.invoke('setPosition', state);
        });
    }
    SetPositionComponent.prototype.ngOnInit = function () {
    };
    var _a;
    SetPositionComponent = __decorate([
        (0, core_1.Component)({
            templateUrl: './set-position.component.html',
            providers: [framework_1.BaseService]
        }),
        __param(3, (0, core_1.Inject)(electron_service_1.ElectronServiceToken)),
        __metadata("design:paramtypes", [dynamicdialog_1.DynamicDialogRef,
            dynamicdialog_1.DynamicDialogConfig,
            framework_1.BaseService, typeof (_a = typeof electron_service_1.ElectronService !== "undefined" && electron_service_1.ElectronService) === "function" ? _a : Object])
    ], SetPositionComponent);
    return SetPositionComponent;
}());
exports.SetPositionComponent = SetPositionComponent;
//# sourceMappingURL=set-position.component.js.map