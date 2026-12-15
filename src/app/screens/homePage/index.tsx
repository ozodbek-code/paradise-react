import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularProducts from "./PopularProducts";
import NewProducts from "./NewProducts";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";

import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setNewProducts, setPopularProducts, setTopUsers } from "./slice"
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enam";
import "../../../css/home.css";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
   setPopularProducts: (data: Product[]) => dispatch(setPopularProducts(data)),
   setNewProducts: (data: Product[]) => dispatch(setNewProducts(data)),
   setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
});



export default function HomePage() {
  const { setPopularProducts, setNewProducts, setTopUsers } = actionDispatch(useDispatch());

   useEffect(() => {
      // Backend server data fetch => DATA
      const product = new ProductService();
    product
    .getProducts({ 
      page: 1, limit: 4, order: "productViews", productCollection: ProductCollection.BOUQUET 
   })
  .then((data) => {
   setPopularProducts(data)
})
  .catch((err) => console.log(err));

  product
  .getProducts({
    page: 1, limit: 4, order: "createdAt",
    })
  .then((data) => setNewProducts(data))
  .catch((err) => console.log(err));

  const member = new MemberService();
  member
  .getTopUsers()
  .then((data) => setTopUsers(data))
  .catch((err) =>  console.log(err))
  
     // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);



  return (
     <div className={"homepage"}>
     <Statistics /> 
     <PopularProducts />
     <NewProducts />
     <Advertisement />
     <ActiveUsers />
     <Events />
  </div>  
  );
}