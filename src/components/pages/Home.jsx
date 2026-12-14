import { useEffect } from "react";
import Hero from "../views/home/Hero";
import Featured from "../views/home/Featured";
import Stats from "../views/home/Stats";
import CallToAction from "../views/home/CallToAction";

export default function Home() {
  useEffect(() => {
    document.title = "Home | Berry";
  }, []);

  return (
    <main>
      <Hero />
      <Featured />
      <Stats />
      <CallToAction />
    </main>
  );
}
