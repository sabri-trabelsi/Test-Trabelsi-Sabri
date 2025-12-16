import { Entity, Column, ObjectIdColumn } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity('employees')
export class Employee {
  @ObjectIdColumn()
  _id!: ObjectId;

  @Column()
  fullName!: string;

  @Column()
  rank!: number;

  @Column()
  salary!: number;
}
