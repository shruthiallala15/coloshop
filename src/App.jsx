import React from "react";
import "./style.css";

import TopNavbar from "./components/TopNavbar";
import MainNavbar from "./components/MainNavbar";
import Banner from "./components/Banner";
import Categories from "./components/Categories";
import NewArrivals from "./components/NewArrivals";
import BestSellers from "./components/BestSellers";
import Footer from "./components/Footer";

const App = () => {
  return (
    //  <div className="App">
      <div>
      <TopNavbar />
      <MainNavbar />
      <Banner />
      <Categories />
      <NewArrivals />
      <BestSellers/>
      <Footer />
    </div>
  );
};

export default App;
