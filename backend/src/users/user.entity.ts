import { BaseEntity, Column, Entity, ManyToOne, PrimaryGeneratedColumn, JoinColumn } from "typeorm"
// import { Course } from "./course.entity";


@Entity({ name: 'user' })
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'name' })
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  phone: string;

@Column()
  course: string;

  // @ManyToOne(() => Course, { eager: true })
  // @JoinColumn({ name: 'course_id' })
  // course: Course;
}