import React from "react";
import Hero from "../components/Hero";
import Homeabout from "../components/Homeabout";
import ProductsCarousel from "../components/ProductsCarousel";
import Homeservices from "../components/Homeservices";
import Homecontact from "../components/Homecontact";
import Map from "../components/Map";
import { useEffect } from "react";
import ClientsSlider from "../components/ClientsSlider";
import { Helmet } from "react-helmet-async";

const Home = () => {
  useEffect(() => {
    document.title = "Aabrax | Home";
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Helmet>
        <meta
          property="og:description"
          content="Explore AabraxConveyor for cutting-edge conveyor solutions designed for efficiency, reliability, and performance in various industries."
        />
        <meta property="og:site_name" content="aabraxconveyor" />
        <meta property="og:title" content="Aabrax | Home" />
      </Helmet>
      <Hero />
      <Homeabout />
      <ProductsCarousel />
      <Homeservices />
      <ClientsSlider />
      <Homecontact />
      <Map />
    </>
  );
};

export default Home;
