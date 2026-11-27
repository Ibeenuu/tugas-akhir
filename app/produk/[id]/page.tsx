import { produkSaya } from "@/data/produk";
import Image from "next/image";
import Link from "next/link";

type Params = Promise<{
    id: string;
}>
const ProdukDetail = async ({params}: {params: Params}) => {
const {id} = await params; 
const produk = produkSaya.find((item) => item.id == parseInt(id));
if (!produk) return 
    return(
    <main className="w-full px-6 pt-10 pb-16 sm:px-10">
    <Link
        href="/"
        aria-label="Kembali ke beranda"
        className="group mb-6 inline-flex rounded-full border border-gray-300 p-3 transition-colors hover:border-black hover:bg-black"
    >
            <Image
                src="/image/arrow.svg"
                alt=""
                width={20}
                height={20}
                className="transition-[filter] group-hover:brightness-0 group-hover:invert"
            />
        
    </Link>
    <div className="flex flex-col items-center justify-center gap-10 lg:flex-row">
        <Image src={produk.image} alt={produk.title}
        width={560} height={700} className="h-175 w-140 rounded-md object-cover"/>
        <div className="text-black">
        <h1 className="text-xl font-semibold">{produk.title}</h1>
        <p className="text-[#707072]">{produk.category}</p>
        <p className="pt-4 ">{produk.price}</p>

        <div className="flex flex-row gap-1 ">
        <Image src={produk.fotpro1} alt="sepatu 1"
        width={70} height={70} className="rounded-md border-2 border-white cursor-pointer transition-colors hover:border-black"/>
        <Image src={produk.fotpro2} alt="sepatu 1"
        width={70} height={70} className="rounded-md border-2 border-white cursor-pointer transition-colors hover:border-black"/>
        <Image src={produk.fotpro3} alt="sepatu 1"
        width={70} height={70} className="rounded-md border-2 border-white cursor-pointer transition-colors hover:border-black"/>
        
        </div>

        <p className="pt-10 font-semibold">Select Size</p>
        <div className="grid grid-cols-3 gap-2 text-center">
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 6</div>
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 6.5</div>
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 7</div>
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 7.5</div>
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 8</div>
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 8.5</div>
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 9</div>
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 9.5</div>
            <div className="min-h-6 rounded-md border-2 border-gray-300 px-3 py-1 cursor-pointer transition-colors hover:border-black flex items-center justify-center">US 10</div>
        </div>

        <div className="mt-5">
            <div className="rounded-full bg-black text-white font-semibold px-4 py-3 text-center cursor-pointer transition-colors hover:bg-gray-400">Add To Bag</div>
            <div className="mt-2 border border-y-gray-300 rounded-full bg-white font-semibold px-4 py-3 text-center cursor-pointer transition-colors hover:border-black">Favourite ♡</div>
        </div>
        <p className="mt-6 w-full max-w-md wrap-break-word">{produk.description}</p>

        </div>
    </div>
    <section aria-labelledby="wearing-it-heading" className="mt-12 w-full">
        <h2 id="wearing-it-heading" className="text-2xl font-bold text-black">
            How Others Are Wearing It
        </h2>
        <p className="mt-2 text-black">
            Upload your photo or mention @Nike on Instagram for a chance to be featured.
        </p>
        <button
            type="button"
            className="mt-4 rounded-full border border-gray-300 px-6 py-2 font-semibold text-black transition-colors hover:border-black"
        >
            Upload Your Photo
        </button>
    </section>
    </main>
    );
}
export default ProdukDetail;