import React from 'react';

const ProductCard  = ({ brand, name, price, image }) => {
    return (
        <div className='pro'>
            <img src="{image}" alt="{image}" />
            <div className="description">
                <span>{brand}</span>
                <h5>{name}</h5>
                <div className="star">
                    {[...Array(5)].map((_, i) => (
                        <i key={i} className="fas fa-star" style={{color: '#ffbd27' }}></i>
                    ))}
                </div>
                <h4>${price}</h4>
            </div>
            <button className='cart-btn'>
                <i className='fa-solid fa-cart-shopping'></i>
            </button>
        </div>
    );
};

export default ProductCard; 