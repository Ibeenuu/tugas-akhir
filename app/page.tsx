'use client'
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {produkSaya} from "../data/produk";

const ProdukPage = () => {
  const router = useRouter();

    const handleLogout = () => {
        router.push("/login");
    };
  return (
    <main className="w-full pb-16">
      <div className="grid w-full grid-cols-2">
        <div className="relative aspect-square">
          <Image
            src="/image/nike basket ball.webp"
            alt="Nike Basketball"
            fill
            priority
            sizes="(max-width: 640px) 50vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-square">
          <Image
            src="/image/nike model.webp"
            alt="Nike Model"
            fill
            priority
            sizes="(max-width: 640px) 50vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      </div>
      
      <section className="px-6 pt-8">
        <h1 className="mb-6 text-2xl font-medium text-black sm:text-3xl">
          Men's
        </h1>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {produkSaya.map((produk) => (
            <Link key={produk.id} href={`/produk/${produk.id}`} className="text-black">
            <img src={produk.image} alt={produk.title} className="mb-3 aspect-square
             w-full object-cover" />
            <h2 className="text-xl font-semibold text-black">{produk.title}</h2>
            <p className="text-xl text-[#707072]">{produk.category}</p>
            <p className="mt-3 text-xl font-bold text-black">{produk.price}</p>
         </Link>
        ))}
        </div>
      </section>
    </main>
    );
}
export default ProdukPage;    
