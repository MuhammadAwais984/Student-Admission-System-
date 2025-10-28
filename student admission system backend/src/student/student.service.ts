import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ) {}

  async findByName(name: string): Promise<Student | null> {
    return this.studentRepo.findOne({ where: { firstName: name } });
  }


  create(createStudentDto: CreateStudentDto): Promise<Student> {
    const student: Student = new Student();
    student.firstName = createStudentDto.firstName;
    student.lastName = createStudentDto.lastName;
    student.age = createStudentDto.age;
    student.class_ = createStudentDto.class_;
    student.subject = createStudentDto.subject;
    student.phoneNumber = createStudentDto.phoneNumber;
    student.fatherName = createStudentDto.fatherName;
    return this.studentRepo.save(student);
  }

  findAll(): Promise<Student[]> {
    return this.studentRepo.find();
  }

  findOne(id: number) {
    return this.studentRepo.findOne({ where: { id } });
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    const student: Student = new Student();
    student.firstName = updateStudentDto.firstName;
    student.lastName = updateStudentDto.lastName;
    student.age = updateStudentDto.age;
    student.class_ = updateStudentDto.class_;
    student.subject = updateStudentDto.subject;
    student.phoneNumber = updateStudentDto.phoneNumber;
    student.fatherName = updateStudentDto.fatherName;
    student.id = id;
    return this.studentRepo.save(student);
  }

  remove(id: number) {
    return this.studentRepo.delete(id);
  }
}
