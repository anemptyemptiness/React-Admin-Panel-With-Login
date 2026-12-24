import './App.css'
import { MainBody } from './components/main/Body';
import { MainHeader } from './components/main/Header';

export default function App() {

  return (
    <>
      <div className="flex flex-col min-h-dvh w-full">
        <MainHeader />
        <MainBody />
      </div>
    </>
  );
}
