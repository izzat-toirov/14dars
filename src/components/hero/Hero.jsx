import React from 'react'
import img from "../../assets/Group 87.png"
import "./Hero.scss"

const Hero = () => {
  return (
    <section className="hero">
        <div className="container">
            <div className="hero-wrapper">
                <div className="hero-card">
                <div className="hero-card__body">
                    <h3>Проектирование и установка систем видеонаблюдения
                    </h3>
                    <p>Защитите свой бизнес от неожиданных сбоев!</p>
                    <button>Узнать больше</button>
                </div>
                <div className="hero-card__image">
                    <img src={img} alt="" />
                </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero