import { Outlet } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import style from './Layout.module.css'

export default function Layout() {
  return (
    <div>
      <Navigation />
      <main>
        <div className={style.container}>
        <Outlet />
        </div>
      </main>
    </div>
  );
}
