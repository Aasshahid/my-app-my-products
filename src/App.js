import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import './App.css';

const products = [
  { id: 1, name: 'Product 1', description: 'Description 1', price: 10 },
  { id: 2, name: 'Product 2', description: 'Description 2', price: 20 },
  { id: 3, name: 'Product 3', description: 'Description 3', price: 30 },
];

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchCart = async () => {
      const querySnapshot = await getDocs(collection(db, 'cart'));
      const cartItems = [];
      querySnapshot.forEach((doc) => {
        cartItems.push({ id: doc.id, ...doc.data() });
      });
      setCart(cartItems);
    };
    fetchCart();
  }, []);

  const addToCart = async (product) => {
    // Optimistic update: add to cart immediately
    const tempId = Date.now().toString(); // Temporary ID for optimistic update
    setCart([...cart, { id: tempId, ...product }]);

    try {
      const docRef = await addDoc(collection(db, 'cart'), product);
      // Replace temp ID with real ID
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === tempId ? { ...item, id: docRef.id } : item
        )
      );
    } catch (error) {
      console.error('Error adding to cart:', error);
      // Revert optimistic update on error
      setCart(prevCart => prevCart.filter(item => item.id !== tempId));
      alert('Failed to add item to cart. Please try again.');
    }
  };

  const removeFromCart = async (index) => {
    const itemToRemove = cart[index];
    await deleteDoc(doc(db, 'cart', itemToRemove.id));
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div className="App">
      <h1>Product Cards</h1>
      <div className="product-container">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
      <Cart cart={cart} removeFromCart={removeFromCart} />
    </div>
  );
}

export default App;
