"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentUser = void 0;
const common_1 = require("@nestjs/common");
exports.CurrentUser = (0, common_1.createParamDecorator)((_data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    return {
        id: request.headers["x-user-id"],
        role: request.headers["x-user-role"],
        email: request.headers["x-user-email"],
    };
});
//# sourceMappingURL=gateway-user.decorator.js.map