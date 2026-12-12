import Link from "next/link";
import { Button } from "../ui/button";
import HeroCarousel from "./HeroCarousel";

const Hero = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
      <div>
        <h1 className="max-w-2xl font-bold text-4xl tracking-tight sm:text-6xl">
          We are changing the way people shop
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis
          necessitatibus rerum accusamus debitis obcaecati corrupti deleniti,
          quas totam hic. Libero iure voluptatum incidunt illo dolorum
          laudantium obcaecati unde, eos consectetur. Unde reiciendis
          repudiandae, nihil neque voluptatum, alias architecto qui provident
          non nostrum, et iusto facere consequuntur reprehenderit laboriosam
          assumenda rerum eaque inventore amet dignissimos! Quas aperiam error a
          et blanditiis.
        </p>
        <Button size="lg" className="mt-10">
          <Link href="/products">Our Products</Link>
        </Button>
      </div>
      <HeroCarousel />
    </section>
  );
};

export default Hero;
