import {
  memo,
  useState,
  type ChangeEvent,
  type Dispatch,
  type FC,
  type FormEvent,
  type SetStateAction,
} from "react";
import type { IBlog } from "./Main";

interface Props {
  setData: Dispatch<SetStateAction<IBlog[]>>;
}
interface IState {
  title: string;
  describtion: string;
}

const initialState: IState = {
  title: "",
  describtion: "",
};

const FormControl: FC<Props> = ({setData}) => {
  const [formData, setFormData] = useState<IState>(initialState);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let newBlog ={
      ...formData,id:Date.now()
    }
    setData(prev=>([...prev,newBlog]))
    console.log(formData);
  };
  return (
    <div className="FormControl">
      <h2>FormControl</h2>
      <form onSubmit={handleSubmit} action="">
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          type="text"
        />
        <input
          name="describtion"
          value={formData.describtion}
          onChange={handleChange}
          type="text"
        />
        <button>submit</button>
      </form>
    </div>
  );
};

export default memo(FormControl);
