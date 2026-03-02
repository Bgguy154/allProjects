import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import IndianGov from './components/IndianGov'
import PaginationComponent from './components/PaginationComponent'
import Cards from './components/Cards'
import flashy_bottle_01 from './assets/flashy_bottle_01.jpeg';
import flashy_bottle_02 from './assets/flashy_bottle_02.jpeg';
import flashy_bottle_03 from './assets/flashy_bottle_03.jpeg';
import flashy_bottle_04 from './assets/flashy_bottle_04.jpeg';
import flashy_bottle_05 from './assets/flashy_bottle_05.jpeg';
import flashy_bottle_06 from './assets/flashy_bottle_06.jpeg';
import flashy_bottle_07 from './assets/flashy_bottle_07.jpeg';
import flashy_bottle_08 from './assets/flashy_bottle_08.jpeg';
import flashy_bottle_09 from './assets/flashy_bottle_09.jpeg';
import AuraFooter from './components/AuraFooter'

function App() {
  const [count, setCount] = useState(0)

    const products = [
  {
    id: 1,
    name: "Cello Homeware Plastic Bottle",
    brand: "AURAGLASS",
    image: `${flashy_bottle_01}`,
    salePrice: 149,
    regularPrice: 180,
    currency: "₹"
  },
  {
    id: 2,
    name: "Aqua Curve Plastic Water Bottle",
    brand: "AURAGLASS",
    image: `${flashy_bottle_01}`,
    salePrice: 99,
    regularPrice: 120,
    currency: "₹"
  },
  {
    id: 3,
    name: "Grip Series Compact Bottle",
    brand: "AURAGLASS",
    image: `${flashy_bottle_02}`,
    salePrice: 89,
    regularPrice: 110,
    currency: "₹"
  },
  {
    id: 4,
    name: "Eco Bottle 1 Litre",
    brand: "AURAGLASS",
    image: `${flashy_bottle_03}`,
    salePrice: 399,
    regularPrice: 499,
    currency: "₹"
  },
  {
    id: 5,
    name: "Kool Convex Insulated Bottle",
    brand: "AURAGLASS",
    image: `${flashy_bottle_04}`,
    salePrice: 173,
    regularPrice: 180,
    currency: "₹"
  },
  {
    id: 6,
    name: "Love Song BPA Free Bottle",
    brand: "AURAGLASS",
    image: `${flashy_bottle_05}`,
    salePrice: 249,
    regularPrice: 299,
    currency: "₹"
  },
  {
    id: 7,
    name: "Crystal Clear Glass Bottle",
    brand: "AURAGLASS",
    image: `${flashy_bottle_06}`,
    salePrice: 349,
    regularPrice: 450,
    currency: "₹"
  },
  {
    id: 8,
    name: "Oxycool Mineral Water Bottle",
    brand: "AURAGLASS",
    image: `${flashy_bottle_07}`,
    salePrice: 20,
    regularPrice: 20,
    currency: "₹"
  },
  {
    id: 9,
    name: "Cello Flip Cap Sports Bottle",
    brand: "AURAGLASS",
    image: `${flashy_bottle_08}`,
    salePrice: 159,
    regularPrice: 199,
    currency: "₹"
  },
  {
    id: 10,
    name: "Premium Steel Insulated Flask",
    brand: "AURAGLASS",
    image: `${flashy_bottle_09}`,
    salePrice: 599,
    regularPrice: 750,
    currency: "₹"
  }
];

  return (
    <>
     {/* <IndianGov/> */}
     {/* <PaginationComponent/> */}
     <Cards products={products}/>
     <AuraFooter/>
    </>
  )
}

export default App

