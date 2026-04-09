// src/coders/coders.controller.ts
import {
  Body,
  Controller,
  Put,
  Req,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import multer from 'multer';
import { CodersService } from './coders.service';
import { UpdateProfileDto } from './update-profile.dto';

@Controller('coders')
export class CodersController {
  constructor(private readonly codersService: CodersService) {}

  @Put('profile')
  @UseInterceptors(
    FileInterceptor('avatar', {
      storage: multer.memoryStorage(),
    }),
  )
  updateProfile(
    @Req() req: any,
    @Body() body: UpdateProfileDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.codersService.updateProfile(req.user.id, body, file);
  }
}