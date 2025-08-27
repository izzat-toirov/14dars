import React from 'react'
import "./Header.scss"
import img from "../../assets/IMAGE (7).svg"

const Header = () => {
    const LISTS = ["Наши услуги", "Статьи", "Информация", "О нас", "Контакты"]
    return (
      <header className="header">
          <div className="container">
              <nav className="navbar">
                      <img src={img} alt="" className="navbar__logo" />
                      <ul className="navbar__lists">
                          {
                              LISTS.map((item, ind)=>{
                                  return <li key={ind}>
                                      <a href="#"><span>{item}</span></a>
                                  </li>
                              })
                          }
                      </ul>
                      <div className="navbar__btn">
                      <button className='btn'>Отправить заявку</button>
                      <button>РУС</button>
                      </div>
              </nav>
          </div>
      </header>
    )
}

export default Header