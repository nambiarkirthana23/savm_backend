import { Controller, Post, Body, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './users.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // Register user
  @Post('create')
  @HttpCode(HttpStatus.CREATED)
  async createUser(@Body() createUserDto: CreateUserDto) {
    return await this.userService.create(createUserDto);
  }

  // Get all registered users (optional)
  @Get('all')
  getAllUsers() {
    return this.userService.getAllUsers();
  }
  // Get all courses for dropdown (optional)



   @Post('callback')
  async callbackRequest(
    @Body()
    body: {
      name: string;
      email: string;
      phone: string;
      problemdescription: string;
    },
  ) {
    return await this.userService.sendCallbackEmail(body);
  }

}
