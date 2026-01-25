import React, {useState } from "react";

const Header = () => {
    const [isActive, setUsActive] = useState(false);

    return (
        <header id="header">
            <h2 className="logo">CARA</h2>
            <ul id="navbar" className={isActive ? 'active' : ''}>
                <li><a className="active" href="/">Home</a></li>
                <li><a href="/shop">Shop</a></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>

            </ul>
        </header>
    )
}