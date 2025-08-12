import { memo } from 'react';
// import Main from './components/form/Main';
import Student from './components/Student/Student';

const App = () => {
  return (
    <div className="App">
      <Student/>
    </div>
  );
};

export default memo(App);