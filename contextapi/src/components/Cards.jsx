import React from 'react';
import Card from './Card';
import '../css/Cards.css'

function Cards({ products }) {
    return (
        <div className="cards-container">
            {products.map((product) => (
                <Card key={product.id} product={product} />
            ))}
        </div>
    );
}

export default Cards;