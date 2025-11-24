// import { BaseEntity, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm"
// import { User } from "./user.entity"

// @Entity({ name: 'course' })
// export class Course extends BaseEntity {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column({ unique: true })
//   name: string;

//   @Column({ nullable: true })
//   description: string;

//   @OneToMany(() => User, (user) => user.course)
//   users: User[];
// }