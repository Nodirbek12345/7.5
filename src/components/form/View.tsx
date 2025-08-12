import { memo, type FC } from 'react';

interface Props{
    data: any
}

const View:FC<Props> = () => {
  return (
    <div className="View">
      <h2>View</h2>
    </div>
  );
};

export default memo(View);