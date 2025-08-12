import { memo, useState } from "react";
import StudentForm from "./StudentForm";
import StudentWrapper from "./StudentWrapper";

export interface IStudent {
  id?: number;
  full_name: string;
  age: number;
  address: string;
  group: string;
}

function Student() {
    const [students, setStudents] = useState<IStudent[]>([]);
    console.log(students);
  return (
    <div>
      <StudentForm setStudents={setStudents} />
      <StudentWrapper students={students} setStudents={setStudents} />
    </div>
  );
}
export default memo(Student)