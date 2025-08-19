import React from 'react'

function Button(props) {
    const {btn_click,btn_txt} =props;
    return (
        <div>
            <button onClick={btn_click}>{btn_txt}</button>
        </div>
    )
}

export default Button