import {
  memo,
  useState,
  type ChangeEvent,
  type Dispatch,
  type FC,
  type FormEvent,
  type SetStateAction,
} from "react";
import type { IStudent } from "./Student";

interface Props {
  setStudents: Dispatch<SetStateAction<IStudent[]>>;
}

const initialState: IStudent = {
  full_name: "",
  age: 0,
  address: "",
  group: "",
};

const StudentForm: FC<Props> = ({ setStudents }) => {
  const [formData, setFormData] = useState<IStudent>(initialState);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let newBlog = {
      ...formData,
      id: Date.now(),
    };
    setFormData(initialState);
    setStudents((prev) => [...prev, newBlog]);
  
  };
  return (
    <div className="w-[500px] m-auto p-5 shadow-2xl rounded-2xl">
      <h2 className="text-[30px] text-center">Add Students</h2>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-5">
        <input
          required
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          placeholder="Full name"
          className="border rounded-2xl p-2 w-[350px] m-auto"
        />
        <input
          required
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          placeholder="Age"
          className="border rounded-2xl p-2 w-[350px] m-auto"
        />
        <input
          required
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Address"
          className="border rounded-2xl p-2 w-[350px] m-auto"
        />
        <input
          required
          name="group"
          value={formData.group}
          onChange={handleChange}
          placeholder="Group"
          className="border rounded-2xl p-2 w-[350px] m-auto"
        />

        <button
          type="submit"
          className="bg-gray-500 text-white p-2 w-[350px] m-auto rounded-2xl"
        >
          Add Student
        </button>
      </form>
    </div>
  );
};

export default memo(StudentForm);
