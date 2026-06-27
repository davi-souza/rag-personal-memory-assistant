"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTypeOrmOptions = void 0;
const path_1 = require("path");
const createTypeOrmOptions = (configService) => ({
    type: 'postgres',
    host: configService.get('DATABASE_HOST'),
    port: Number(configService.get('DATABASE_PORT')),
    database: configService.get('DATABASE_NAME'),
    username: configService.get('DATABASE_USER'),
    password: configService.get('DATABASE_PASSWORD'),
    autoLoadEntities: true,
    synchronize: false,
    migrations: [(0, path_1.join)(__dirname, 'migrations', '*.{ts,js}')],
});
exports.createTypeOrmOptions = createTypeOrmOptions;
//# sourceMappingURL=typeorm-options.js.map