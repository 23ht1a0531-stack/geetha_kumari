import React from "react";

function App() {
  const sarees = [
    {
      name: "Kanchipuram Silk",
      price: "₹8,999",
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500",
    },
    {
      name: "Banarasi Silk",
      price: "₹6,499",
      image:
        "https://images.unsplash.com/photo-1618244972963-dbad68f4b9d5?w=500",
    },
    {
      name: "Cotton Saree",
      price: "₹2,199",
      image:
        "https://images.unsplash.com/photo-1594736797933-d0a4d5e6f5bd?w=500",
    },
    {
      name: "Designer Saree",
      price: "₹5,499",
      image:
        "https://images.unsplash.com/photo-1602810319428-019690571b5b?w=500",
    },
  ];

  return (
    <>
      <style>{`
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:Arial, Helvetica, sans-serif;
      }

      body{
        background:#faf7f5;
      }

      nav{
        display:flex;
        justify-content:space-between;
        align-items:center;
        padding:20px 8%;
        background:white;
        position:sticky;
        top:0;
        box-shadow:0 3px 10px rgba(0,0,0,.1);
        z-index:100;
      }

      nav h2{
        color:#b03060;
      }

      nav ul{
        display:flex;
        gap:25px;
        list-style:none;
      }

      nav a{
        text-decoration:none;
        color:#333;
        font-weight:bold;
      }

      .hero{
        display:flex;
        align-items:center;
        justify-content:space-between;
        padding:60px 8%;
        gap:40px;
        flex-wrap:wrap;
      }

      .hero-text{
        flex:1;
      }

      .hero-text h1{
        font-size:52px;
        color:#7b1e4f;
        margin-bottom:20px;
      }

      .hero-text p{
        color:#555;
        line-height:1.8;
        margin-bottom:25px;
      }

      .btn{
        padding:14px 30px;
        background:#b03060;
        color:white;
        border:none;
        border-radius:30px;
        cursor:pointer;
        font-size:16px;
      }

      .hero img{
        width:420px;
        max-width:100%;
        border-radius:20px;
        box-shadow:0 15px 40px rgba(0,0,0,.2);
      }

      .title{
        text-align:center;
        margin:50px 0;
        color:#7b1e4f;
        font-size:35px;
      }

      .cards{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
        gap:25px;
        padding:0 8%;
      }

      .card{
        background:white;
        border-radius:18px;
        overflow:hidden;
        box-shadow:0 8px 18px rgba(0,0,0,.1);
        transition:.4s;
      }

      .card:hover{
        transform:translateY(-10px);
      }

      .card img{
        width:100%;
        height:330px;
        object-fit:cover;
      }

      .card-content{
        padding:18px;
      }

      .card h3{
        color:#7b1e4f;
      }

      .price{
        color:#b03060;
        font-size:22px;
        margin:10px 0;
      }

      .buy{
        width:100%;
        background:#7b1e4f;
        color:white;
        border:none;
        padding:12px;
        border-radius:8px;
        cursor:pointer;
      }

      .categories{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
        gap:20px;
        padding:40px 8%;
      }

      .cat{
        background:#fff;
        padding:35px;
        text-align:center;
        border-radius:15px;
        font-size:20px;
        font-weight:bold;
        color:#7b1e4f;
        box-shadow:0 5px 15px rgba(0,0,0,.1);
      }

      .about{
        padding:70px 8%;
        display:flex;
        gap:40px;
        flex-wrap:wrap;
        align-items:center;
      }

      .about img{
        width:420px;
        max-width:100%;
        border-radius:20px;
      }

      .about-text{
        flex:1;
      }

      .about-text h2{
        color:#7b1e4f;
        margin-bottom:20px;
      }

      .about-text p{
        line-height:1.8;
        color:#555;
      }

      .reviews{
        padding:40px 8%;
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
        gap:25px;
      }

      .review{
        background:white;
        padding:25px;
        border-radius:15px;
        box-shadow:0 5px 15px rgba(0,0,0,.1);
      }

      footer{
        background:#7b1e4f;
        color:white;
        text-align:center;
        padding:30px;
        margin-top:50px;
      }

      @media(max-width:768px){

      nav{
      flex-direction:column;
      gap:15px;
      }

      nav ul{
      flex-wrap:wrap;
      justify-content:center;
      }

      .hero{
      text-align:center;
      }

      .hero-text h1{
      font-size:38px;
      }

      }

      `}</style>

      <nav>
        <h2>👑 Royal Sarees</h2>

        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Collections</a></li>
          <li><a href="#">Categories</a></li>
          <li><a href="#">Reviews</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <h1>Elegance Woven in Every Thread</h1>

          <p>
            Discover premium silk, cotton and designer sarees crafted with
            timeless tradition and modern elegance.
          </p>

          <button className="btn">Shop Now</button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700"
          alt=""
        />
      </section>

      <h2 className="title">Featured Sarees</h2>

      <div className="cards">
        {sarees.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.image} alt="" />

            <div className="card-content">
              <h3>{item.name}</h3>

              <div className="price">{item.price}</div>

              <button className="buy">Buy Now</button>
            </div>
          </div>
        ))}
      </div>

      <h2 className="title">Shop By Category</h2>

      <div className="categories">
        <div className="cat">Silk Sarees</div>
        <div className="cat">Cotton Sarees</div>
        <div className="cat">Wedding Collection</div>
        <div className="cat">Party Wear</div>
      </div>

      <section className="about">

        <img
          src="https://images.unsplash.com/photo-1594736797933-d0a4d5e6f5bd?w=700"
          alt=""
        />

        <div className="about-text">

          <h2>Why Choose Royal Sarees?</h2>

          <p>
            We bring authentic Indian craftsmanship to your wardrobe. Every
            saree is handpicked for quality, elegance, and comfort. Our mission
            is to celebrate Indian tradition with modern fashion.
          </p>

        </div>

      </section>

      <h2 className="title">Customer Reviews</h2>

      <div className="reviews">

        <div className="review">
          ⭐⭐⭐⭐⭐
          <p>
            Beautiful collection and amazing quality. Loved my silk saree.
          </p>
          <h4>- Priya</h4>
        </div>

        <div className="review">
          ⭐⭐⭐⭐⭐
          <p>
            Fast delivery and premium packaging. Highly recommended.
          </p>
          <h4>- Swathi</h4>
        </div>

        <div className="review">
          ⭐⭐⭐⭐⭐
          <p>
            Elegant designs at affordable prices. Excellent shopping
            experience.
          </p>
          <h4>- Kavya</h4>
        </div>

      </div>

      <footer>
        <h3>Royal Sarees</h3>
        <p>© 2026 All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;