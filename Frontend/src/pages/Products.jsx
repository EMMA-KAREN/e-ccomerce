function Products(){
  const products =[
    {
        id:1,
        name: 'laptop',
        price:'$200'
    },
     {
        id:2,
        name: 'phone',
        price:'$200'
    },
     {
        id:3,
        name: 'headphone',
        price:'$200'
    },
  ]

return (
    <div classname ='container'>
        <h1> Products</h1>
{/* loop through produts */}
{products.map((product) => (
    <div classname = 'card' key={product.id}>
        {/* product name */}
        <h3>
            {product.name}
        </h3>
     {/* price */}
     <p>{product.price }</p>
     {/* buy button */}
     <button>BUY NOW</button>
    </div>
))}
    </div>
);
};
export default Products;