import React, { useEffect,useState } from 'react'

const InfiniteScroll = () => {
    const [count, setcount] = useState(50);
    const elements = [];
    for (let i = 1; i <= count; i++) {
        elements.push(i);
    }

    useEffect(() => {
        function onscroll() {
            if (window.innerHeight + window.scrollY >= window.document.body.offsetHeight - 30) {
                setcount(count + 50);
            }
        }
        window.addEventListener("scroll", onscroll);
        return (() => window.removeEventListener("scroll", onscroll));
    },[count])
    return (
        <div>
            {
                elements.map((item, index) => {
                   return <div key={index}>{item}</div>
                })
            }
        </div>
    )
}

export default InfiniteScroll