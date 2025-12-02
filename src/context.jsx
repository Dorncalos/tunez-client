/* eslint-disable react-refresh/only-export-components */
import React, {useContext} from 'react'
import {useState, useEffect} from 'react'
import axios from 'axios'

const AppContext = React.createContext()

const allProductsUrl = 'https://fakestoreapi.com/products'
/*const singleProductUrl = 'https://fakestoreapi.com/products/1'
const allCartsUrl = 'https://fakestoreapi.com/carts'
const singleCartUrl = 'https://fakestoreapi.com/carts/1'
*/

const AppProvider = ({children}) => {

    const [showSigninModal, setShowSigninModal] = useState(false)
    const [showLoginModal, setShowLoginModal] = useState(false)
    const [cartProducts, setCartProducts] = useState([])
    const [products, setproducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')


    const fetchProducts = async(url) => {
        setLoading(true)
        try {
            const {data} = await axios(url)
            if(data){
                setproducts(data)
            } else{
                setproducts([])
            }
            console.log(data)
        } catch (error) {
            console.log(error)
        }
        setLoading(false)
    }

    const addToCart = (id) => {
       const alreadyCart = cartProducts.find((item) => item.id===Number(id))
       if(alreadyCart) return
       const cartProduct = products.find((item) => item.id===Number(id))
       const updatedCart = [...cartProducts,cartProduct]
       setCartProducts(updatedCart)
    }

    const removeFromCart = (id) => {
        const updatedCart = cartProducts.filter((item) => item.id!==Number(id))
        setCartProducts(updatedCart)
    }

    useEffect(() => {
        const fetchData = async () => {
            await fetchProducts(allProductsUrl)
        }
         fetchData()
    },[])
        
    useEffect(() => {
        if(!searchTerm) return
        const fetchData = async () => {
            await fetchProducts(`${allProductsUrl}${searchTerm}`)
        }
        fetchData()
    },[searchTerm])


    const handleSigninModal = () => {

        setShowSigninModal(!showSigninModal)
    }
    const handleLoginModal = () => {

        setShowLoginModal(!showLoginModal)
    }


  

    







   
  
    return <AppContext.Provider value={{

        showSigninModal,handleSigninModal,showLoginModal,handleLoginModal,addToCart,removeFromCart,cartProducts,products,loading,setSearchTerm,

        }}>
        {children}
    </AppContext.Provider>

 }


export const useGlobalContext = () =>{
    return useContext(AppContext)
}

export { AppContext, AppProvider} 


