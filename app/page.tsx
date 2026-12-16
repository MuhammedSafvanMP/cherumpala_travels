// import React from "react";

// import ServicesPage from "./services";
// import FooterPage from "./footer";
// import HomePage from "./home";
// import FleetPage from "./fleet/page";
// import AboutPage from "./about/page";
// import RoutesPage from "./routes/page";
// import NavPage from "./navbar";



// export default function Home() {
//   return (
//     <>
//     <NavPage />
//     <HomePage />
//     <FleetPage />
//     <AboutPage />
//     <RoutesPage />
//     <ServicesPage />
//     <FooterPage />
//     </>
   
//   );
// }



// import ServicesPage from "./services";
// import HomePage from "./home";
// import FleetPage from "./fleet/page";
// import AboutPage from "./about/page";
// import RoutesPage from "./routes/page";

// export default function Home() {
//   return (
//     <>
//       <main>
//         <div id="top">
//           <HomePage />
//         </div>

//         <section  id="fleet">
//           <FleetPage />
//         </section>

//         <section id="about">
//           <AboutPage />
//         </section>

//         <section id="routes">
//           <RoutesPage />
//         </section>

//         <section id="services">
//           <ServicesPage />
//         </section>
//       </main>
//     </>
//   );
// }



import ServicesPage from "./services";
import HomePage from "./home";
import FleetPage from "./fleet/page";
import AboutPage from "./about/page";
import RoutesPage from "./routes/page";

export default function Home() {
  return (
    <main>
      <div id="top">
        <HomePage />
      </div>

      <section id="fleet" className="scroll-mt-[25px]">
        <FleetPage />
      </section>

      <section id="about" className="scroll-mt-[25px]">
        <AboutPage />
      </section>

      <section id="routes" className="scroll-mt-[25px]">
        <RoutesPage />
      </section>

      <section id="services" className="scroll-mt-[25px]">
        <ServicesPage />
      </section>
    </main>
  );
}

