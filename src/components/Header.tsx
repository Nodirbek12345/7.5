import { memo, useState, type FC } from 'react';

interface Props {
  title: string
  price: number
  show?: boolean
  // data: null | IProduct[]
}

const Header: FC<Props> = ({title, price, show}) => {
  const [count, setCount] = useState<number>(0) // generics
  return (
    <div className="Header">
      {
        show && 
        <h2>{title} {price} {count}</h2>
      }
      <button onClick={()=> setCount(p => p + 1)}>increment</button>
    </div>
  );
};

export default memo(Header);

