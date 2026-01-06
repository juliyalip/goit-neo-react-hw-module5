import { NavLink } from "react-router";
import clsx from 'clsx';
import style from './Navigation.module.css'

const buildLinkClass = ({ isActive }) => {
  return clsx(style['base'], isActive && style['active']);
};

export default function Navigation(){
    return(
        <nav className={style.container}>
            <NavLink to="/" className={buildLinkClass}>Home</NavLink>
            <NavLink to="/movies" className={buildLinkClass}>Movies</NavLink>
        </nav>
    )
}