import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Student {
    
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column()
    fatherName: string;

    @Column()
    age: number;

    @Column({ name: 'class' })
    class_: string;
    
    @Column()
    subject: string;

    @Column()
    phoneNumber: string;

    

}
