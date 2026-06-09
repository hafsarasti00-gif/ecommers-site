
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Loader from '../layouts/Loader';
import apis from '../config/apis';
import { getProducts } from '../../server/controllers/productscontroller';

const Index = () => {
    const [loader, setLoader] = useState(false);
    // Fixed: Renamed 'getProducts' to 'products' to avoid conflict with the function name
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProducts();
    }, []);

    const Product = async () => {
        try {
            setLoader(true);
            const { data } = await axios.get(apis.prod);
            const {  products } = data;
            setProducts(products);
            setLoader(false);
        } catch (err) {
            setLoader(false);
            console.log(err.message);
        }
    };

    return (
        <>
            {loader && <Loader />}
            {/* You can now map through 'products' here */}
            {products.map((item) => (
                <div key={item.id}>{item.name}</div>
            ))}
        </>
    );
};

export default Index; 