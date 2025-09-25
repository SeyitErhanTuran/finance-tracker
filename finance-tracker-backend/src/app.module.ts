import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'erhan',
      password: '123321',
      database: 'financedb',
      autoLoadEntities: true,
      synchronize: true, // geliştirme için tabloyu otomatik oluştur
    }),
    UsersModule,
  ],
})
export class AppModule {}

