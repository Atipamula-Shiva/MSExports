// import React from 'react';
// import { Package, Coffee, Gem, Wheat, Car, Cpu } from 'lucide-react';

// const OurProducts = ({ id }) => {
//   const categories = [
//     {
//       icon: <Coffee size={32} />,
//       title: "Agricultural Products",
//       items: ["Coffee Beans", "Spices", "Grains", "Tea Leaves"]
//     },
//     {
//       icon: <Gem size={32} />,
//       title: "Minerals & Metals",
//       items: ["Copper Ore", "Iron Ore", "Precious Stones", "Industrial Minerals"]
//     },
//     {
//       icon: <Cpu size={32} />,
//       title: "Electronics",
//       items: ["Consumer Electronics", "Components", "Telecom Equipment", "Industrial Electronics"]
//     },
//     {
//       icon: <Car size={32} />,
//       title: "Automotive Parts",
//       items: ["Engine Components", "Electrical Parts", "Body Parts", "Accessories"]
//     },
//     {
//       icon: <Package size={32} />,
//       title: "Industrial Goods",
//       items: ["Machinery", "Raw Materials", "Tools", "Equipment"]
//     },
//     {
//       icon: <Wheat size={32} />,
//       title: "Textiles",
//       items: ["Cotton Fabric", "Silk", "Wool", "Synthetic Textiles"]
//     }
//   ];

//   return (
//     <section id={id} className="products-section">
//       <div className="container">
//         <div className="section-header">
//           <h2>Our Products</h2>
//           <p className="section-subtitle">Quality products sourced from around the world</p>
//         </div>
        
//         <div className="products-grid">
//           {categories.map((category, index) => (
//             <div key={index} className="product-category">
//               <div className="category-icon">
//                 {category.icon}
//               </div>
//               <h3>{category.title}</h3>
//               <ul className="product-list">
//                 {category.items.map((item, itemIndex) => (
//                   <li key={itemIndex}>{item}</li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OurProducts;

import React from 'react';
import { Coffee } from 'lucide-react';

const OurProducts = ({ id }) => {
  // Agricultural products with image references
  const agriculturalProducts = [
    {
      id: 1,
      name: "Mirchi",
      imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/049/082/693/small/a-pile-of-fresh-red-hot-chilli-peppers-form-the-background-shown-from-above-photo.jpg",
      alt: "Fresh coffee beans"
    },
    {
      id: 2,
      name: "Tureric Fingers",
      imageUrl: "https://tiimg.tistatic.com/fp/1/008/525/natural-color-aroma-dried-turmeric-finger-513.jpg",
      alt: "Assorted spices"
    },
    {
      id: 3,
      name: "Jaggery",
      imageUrl: "https://www.dhampurgreen.com/cdn/shop/articles/1.png?v=1753444662",
      alt: "Variety of grains"
    },
    {
      id: 4,
      name: "Tomatos",
      imageUrl: "https://th.bing.com/th/id/OIP.sB6VYXQ8VtnhQZk5--rRpQHaE8?w=253&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      alt: "Variety of grains"
    },
    
  ];

  return (
    <section id={id} className="products-section">
      <div className="container">
        <div className="section-header">
          <div className="category-icon" style={{ marginBottom: '1rem' }}>
            <Coffee size={48} />
          </div>
          <h2>Our Products</h2>
          <p className="section-subtitle">High-quality agricultural products sourced from trusted farms worldwide</p>
        </div>
        
        <div className="products-grid" style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '2rem',
          marginTop: '3rem'
        }}>
          {agriculturalProducts.map((product) => (
            <div key={product.id} className="product-card" style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}>
              <div className="product-image" style={{
                width: '100%',
                height: '200px',
                overflow: 'hidden'
              }}>
                <img 
                  src={product.imageUrl} 
                  alt={product.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>
              <div className="product-info" style={{
                padding: '1.5rem',
                textAlign: 'center'
              }}>
                <h3 style={{
                  margin: '0 0 0.5rem 0',
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#333'
                }}>
                  {product.name}
                </h3>
                <p style={{
                  margin: 0,
                  color: '#666',
                  fontSize: '0.9rem'
                }}>
                  Premium Quality
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProducts;