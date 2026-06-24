import React from "react";
import { useState } from "react";

const textTranslation = {
    ru: {
        aboutText: 'текст на р "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."',
        close: 'закрыть'
    },
    en: {
        aboutText: 'text "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."',
        close: 'close'
    }
};



export default function About({lang}){
const tt = textTranslation[lang || 'en'];
const[isOpenPop, setIsOpenPop] = useState(false);
const h = window.screen.height;

return (
    <>
    <button onClick={() => setIsOpenPop(true)} style={{height: '30px', fontSize: '20px', borderRadius: '4px', border: '1px solid #ccc', cursor: 'pointer'}}>About</button>
    {isOpenPop &&(
        <div style={{position: 'fixed', background: 'rgba(128, 128, 126, 0.8)', padding: '200px 100px', top: '10px' }}>
            <div style={{background: '#ffffff', padding: ' 40px', minHeight: '450px'}}>
            <p>{tt.aboutText}</p>
            <button onClick={() => setIsOpenPop(false)} style={{fontSize: '20px'}}>
                {tt.close}
            </button>
            </div>
        </div>
    )}
    </>
)
}