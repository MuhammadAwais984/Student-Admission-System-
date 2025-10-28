import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentDto } from './create-student.dto';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {
  firstName: string;
  lastName: string;
  age: number;
  class_: string;
  subject: string;
  phoneNumber: string;
  fatherName: string;
}
