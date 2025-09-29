'use client'

import Styles from './page.module.css'
import { useState } from 'react'

export default function App() {
    const [state, setState] = useState(false);
    {if (state === false) {
        return (
        <>
        <div className={`${Styles['main']}`}>
            <div className={Styles['button-container']}>
                <button className={`${Styles['button']} ${Styles['green']}`}>Sign in</button>
                <button className={`${Styles['button']} ${Styles['white']}`}>Sign up</button>
            </div>
            <div className={Styles['title-container']}>
                <h1 className={`${Styles['title']}`}>Хотите научиться программировать?</h1>
                <div className={Styles['button-yes-container']}>
                    <button className={`${Styles['button-yes']}`} onClick={() => {setState(true)}}>ДА!</button>
                </div>
            </div>
        </div>
        </>
    )
    }
    else {
        return (
            <>
            <div className={`${Styles['main']} ${Styles['main-2']}`}>
                <div className={Styles['button-container']}>
                    <button className={`${Styles['button']} ${Styles['green']}`}>Sign in</button>
                    <button className={`${Styles['button']} ${Styles['white']}`}>Sign up</button>
                </div>
                <div className={`${Styles['pictures-main-container']}`}>
                    <div className={`${Styles['pictures-container']}`}>
                        <div className={`${Styles['card']}`}>
                            <img className={`${Styles['pictures']}`} src='pictures/python.webp' />
                            <p>Python</p>
                        </div>
                        <div className={`${Styles['card']}`}>
                            <img className={`${Styles['pictures']}`} src='pictures/js.webp' />
                            <p>JavaScript</p>
                        </div>
                        <div className={`${Styles['card']}`}>
                            <img className={`${Styles['pictures']}`} src='pictures/react.webp' />
                            <p>React</p>
                        </div>
                    </div>
                    <button className={`${Styles['button-reg']}`}>Зарегестрироваться</button>
                </div>
            </div>
            </>
        )
    }
}
}