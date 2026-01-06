import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column() fullName: string;
  @Column({ unique: true }) username: string;
  @Column({ unique: true }) email: string;
  @Column() phone: string;
  @Column() address: string;
  @Column() gender: string;
  @Column() password: string; // Plain text for now as per "Validation not mandatory"
}