import type { Dispatch, SetStateAction } from "react";
import { memo } from "react";
import type { IStudent } from "./Student";

interface Props {
  students: IStudent[];
  setStudents: Dispatch<SetStateAction<IStudent[]>>;
}

function StudentWrapper({ students, setStudents }: Props) {
  const deleteStudent = (id: number) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  return (
    <div className="grid grid-cols-4 gap-10 p-10">
      {students.map((student) => (
        <div
          key={student.id}
          className="flex bg-gray-300 flex-col gap-3 justify-between  p-5 rounded-2xl"
        >
          <p className="font-bold">{student.full_name}</p>
          <p className="text-sm">Age: {student.age}</p>
          <p className="text-sm">Group: {student.group}</p>
          <p className="text-sm">Address: {student.address}</p>

          <button
            onClick={() => student.id !== undefined && deleteStudent(student.id)}
            className="bg-red-500 text-white w-[150px] px-3 py-1 rounded-xl"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
export default memo(StudentWrapper);
