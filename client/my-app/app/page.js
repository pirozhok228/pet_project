'use client'

import Styles from './page.module.css'
import { useState } from 'react'

export default function App() {
    const [state, setState] = useState(false);
    {if (state === false) {
        return (
        <>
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
        </>
    )
    }
    else {
        return <h1>Следующая страница</h1>
    }
}
}