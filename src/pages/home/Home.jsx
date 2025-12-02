import './Home.scss'
import Products from '../../components/products/Products'
const Home = () => {

  

  return (
    <div className="home">
      <div className="header">
        <div className="header-links">
            <div className="left"> 
                <a href="">Categories</a >
                <a href="">Featured Selections</a >
                <a href="">Order Protection</a >
            </div>
            <div className="right">
                <a href="">Buyer Central</a>
                <a href="">Help Center</a>
                <a href="">Become a Supplier</a> 
            </div>
        </div>
        <div className="search-box">
            <form role="search">
                <input 
                    type="search" 
                    placeholder="What are you looking for?" 
                    aria-label="Search"
                />
                <button type="submit">Search</button>
            </form>
        </div>
        <div className="header-components">
            <a href="">All</a>
            <a href="">T-Shirts</a>
            <a href="">Shoes</a>
            <a href="">Accesories</a>
            <a href="">Bags</a>
            <a href="">Dresses</a>
            <a href="">Electronics</a>
        </div>
      </div> 

      <div className="sort">sort</div>

 
      <div className="products">
          <Products />
      </div>
    </div>
  )
}

export default Home

/* <Login />
        <Logout />
        <Signin />
        <Product /> */
