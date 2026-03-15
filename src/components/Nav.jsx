import React from "react";
import { aboutIcon, callIcon, homeIcon, infoIcon, logo } from "./images";

const Nav = () => {
  return (
    <>
      <nav className="nav">
        <div className="container">
          <div className="nav__content">
            <img src={logo} alt="" />

            <ul className="nav__list">
              <li><a href="" className="nav__item">Home</a></li>
              <li><a href="" className="nav__item">About</a></li>
              <li><a href="" className="nav__item">Contact</a></li>
            </ul>
          </div>
          <div className="nav__mobile">
            <ul className="nav__mobile-list">

              <li>
                <a href="" className="nav__mobile-link">
                <img src={homeIcon} alt="" />
                <div className="nav__mobile-word">Home</div>

                </a>
              </li>

              <li>
                <a href="" className="nav__mobile-link">
                <img src={infoIcon} alt="" />
                <div className="nav__mobile-word">Info</div>

                </a>
              </li>              

              <li>
                <a href="" className="nav__mobile-link">
                <img src={aboutIcon} alt="" />
                <div className="nav__mobile-word">About</div>

                </a>
              </li>
              <li>
                <a href="" className="nav__mobile-link">
                <img src={callIcon} alt="" />
                <div className="nav__mobile-word">Contact</div>

                </a>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Nav;
