import { Injectable, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './users.dto';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
  ) {}

  // Create new user
  async create(createUserDto: CreateUserDto): Promise<User> {
    const { name, email, phone, course } = createUserDto;

    const existingEmail = await this.userRepository.findOne({ where: { email } });
    if (existingEmail) throw new ConflictException('Email already exists');

    const existingPhone = await this.userRepository.findOne({ where: { phone } });
    if (existingPhone) throw new ConflictException('Phone number already exists');

    const user = this.userRepository.create({
      name,
      email,
      phone,
      course,
    });

    return await this.userRepository.save(user);
  }

  // Get all users
  async getAllUsers() {
    return await this.userRepository.find();
  }



  async sendCallbackEmail(formData: {
  name: string;
  email: string;
  phone: string;
  problemdescription: string;
}) {
  const { name, email, phone, problemdescription } = formData;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // await transporter.sendMail({
    //   from: this.configService.get('EMAIL_USER'),
    //   to: this.configService.get('EMAIL_USER'),
    //   subject: `📞 Callback Request from ${name}`,
    //   html: `
    //     <h3>New Callback Request</h3>
    //     <p><b>Name:</b> ${name}</p>
    //     <p><b>Email:</b> ${email}</p>
    //     <p><b>Phone:</b> ${phone}</p>
    //     <p><b>Problem:</b> ${problemdescription}</p>
    //   `,
    // });


    await transporter.sendMail({
  from: `"Callback Request" <${process.env.EMAIL_USER}>`,  // Always your Gmail
  to: process.env.EMAIL_USER,  // You receive the email
  replyTo: email,              // User’s email for replying
  subject: `📞 Callback Request from ${name}`,
  html: `
    <h3>New Callback Request</h3>
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Phone:</b> ${phone}</p>
    <p><b>Problem:</b> ${problemdescription}</p>
  `,
});


    await transporter.verify();

    return { message: "Callback request email sent successfully" };  // FIX
  } catch (err) {
    console.error('Error sending callback email:', err);
    throw new BadRequestException('Failed to send callback request email.');
  }
}

}
