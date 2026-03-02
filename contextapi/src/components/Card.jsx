import React, { useState } from 'react';
import '../css/Card.css';

function Card({ product }) {
    const [hovered, setHovered] = useState(false);

    return (
        <div className="card">
            <div
                className="card-image-wrapper"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <img
                    src={hovered && product.hoverImage ? product.hoverImage : product.image}
                    alt={product.name}
                    className="card-image"
                />

                {hovered && (
                    <button className="add-to-cart-btn">
                        Add to Cart
                    </button>
                )}
            </div>

            <p className="card-brand">
                <strong>{product.brand}</strong>
            </p>

            <h3 className="card-name">{product.name}</h3>

            <div className="card-price-wrapper">
                <span className="card-sale-price">
                    {product.currency}{product.salePrice}
                </span>
                {product.regularPrice !== product.salePrice && (
                    <span className="card-regular-price">
                        {product.currency}{product.regularPrice}
                    </span>
                )}
            </div>
        </div>
    );
}

export default Card;