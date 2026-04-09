// src/coders/coders.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { UpdateProfileDto } from './update-profile.dto';
import { uploadAvatar } from '../../utils/uploadAvatar';

@Injectable()
export class CodersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

  async updateProfile(
    coderId: string,
    body: UpdateProfileDto,
    file?: Express.Multer.File,
  ) {
    const updates: any = {};

    if (body.first_name) updates.first_name = body.first_name;
    if (body.last_name) updates.last_name = body.last_name;
    if (body.about) updates.about = body.about;

    if (file) {
      const avatarUrl = await uploadAvatar(file);
      if (avatarUrl) updates.avatar = avatarUrl;
    }

    const updatedUser = await this.userModel.findByIdAndUpdate(
      coderId,
      { $set: updates },
      { new: true },
    );

    if (!updatedUser) {
      throw new NotFoundException('Coder not found');
    }

    return updatedUser;
  }
}