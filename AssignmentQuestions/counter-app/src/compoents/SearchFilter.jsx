import React, { useEffect, useState } from 'react'

const SearchFilter = () => {
    const [products,setProducts]=useState([]);
    const [filteredProducts,setFilteredProducts]=useState([]);
    const [loading,setloading]=useState(true);
    const [searchTerm,setSearchterm]=useState("");
    const [error,setError]=useState(null);

    useEffect(()=>{
      async function fetchproducts() {
        try{
        const response=await fetch("https://fakestoreapi.com/products");
        if(!response.ok)throw new Error("Unable to get data");
        const data=await response.json();
        setProducts(data);
        setFilteredProducts(data);
        }
        catch(err){
        setError(err);
        }
        finally{
            setloading(false);
        }
      }
      fetchproducts();
    },[])

    useEffect(()=>{
      const filtered=products.filter(product=>
            product.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredProducts(filtered);
    },[searchTerm,products])


     // Loading state
  if (loading) return <p>Loading products...</p>;

  // Error state
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
        <h2>Product Search</h2>
        <input
        type='text'
        placeholder='Search product'
        value={searchTerm}
        onChange={e=>setSearchterm(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "15px"
        }}
        />
        <ul>
            {
                filteredProducts.length>0?(
                   filteredProducts.map((product)=>{
                    return <li key={product.id}>{product.title}</li>
                   })
                ):(
                <p>No product found</p>
            )}
        </ul>

    </div>
  )
}

export default SearchFilter