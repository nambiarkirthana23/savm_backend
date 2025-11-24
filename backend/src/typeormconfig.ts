// import { TypeOrmModuleAsyncOptions, TypeOrmModuleOptions } from "@nestjs/typeorm";
// import { User } from "./users/user.entity";
// import { join } from "path";
// import { ConfigModule, ConfigService } from "@nestjs/config";


// export default class TypeOrmConfig {
//     static getOrmConfig(configService: ConfigService): TypeOrmModuleOptions {
//         return {
//             type: 'mysql',
//             host: configService.get('DB_HOST'),
//             port: configService.get('DB_PORT'),
//             username: configService.get('DB_USERNAME'),
//             password: configService.get('DB_PASSWORD'),
//             database: configService.get('DB_NAME'),
//             entities: [__dirname, '**', '*.entity.{ts,js}'],
//             synchronize: true,
//             autoLoadEntities: true,
            
//             // migrations:['dist/db/migrations/*.js']

//         };
//     }
// }

// // const typeOrmconfig =new TypeOrmConfig()

// export const typeOrmconfigAsync: TypeOrmModuleAsyncOptions = {
//     imports: [ConfigModule],
//     useFactory: async (configService: ConfigService): Promise<TypeOrmModuleOptions> => TypeOrmConfig.getOrmConfig(configService),
//     inject: [ConfigService],
// }


import { TypeOrmModuleAsyncOptions, TypeOrmModuleOptions } from "@nestjs/typeorm";
import { join } from "path";
import { ConfigModule, ConfigService } from "@nestjs/config";

export default class TypeOrmConfig {
    static getOrmConfig(configService: ConfigService): TypeOrmModuleOptions {
        return {
            type: 'postgres', // changed from 'mysql' to 'postgres'
            host: configService.get<string>('DB_HOST'),
            port: configService.get<number>('DB_PORT'), // convert to number
            username: configService.get<string>('DB_USERNAME'),
            password: configService.get<string>('DB_PASSWORD'),
            database: configService.get<string>('DB_NAME'),
            entities: [join(__dirname, '**', '*.entity.{ts,js}')],
            synchronize: true, // keep true for dev, false in production
            autoLoadEntities: true,
            
            // migrations: ['dist/db/migrations/*.js'],
        };
    }
}

export const typeOrmconfigAsync: TypeOrmModuleAsyncOptions = {
    imports: [ConfigModule],
    useFactory: async (configService: ConfigService): Promise<TypeOrmModuleOptions> =>
        TypeOrmConfig.getOrmConfig(configService),
    inject: [ConfigService],
};
