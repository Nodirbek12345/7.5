import { memo, useState, type ChangeEvent, type FormEvent } from "react";

interface IState {
  fname: string;
  lname: string;
  address?: string;
}

const initialState: IState = {
  fname: "",
  lname: "",
  address: "",
};

const Footer = () => {
  const [formData, setFormData] = useState<IState>(initialState);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  console.log(formData);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="Footer">
      <h2>Footer</h2>
      <form onSubmit={handleSubmit} action="">
        <input
          name="fname"
          value={formData.fname}
          onChange={handleChange}
          type="text"
        />
        <input
          name="lname"
          value={formData.lname}
          onChange={handleChange}
          type="text"
        />
        <input
          name="address"
          value={formData.address}
          onChange={handleChange}
          type="text"
        />
        <button>submit</button>
      </form>

      <button>reset</button>
    </div>
  );
};

export default memo(Footer);
