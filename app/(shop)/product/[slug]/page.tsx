import { QuantitySelector, SizeSelector } from "@/components"
import ProductSlideshow from "@/components/product/slideshow/ProductSlideshow"
import ProductSlideshowMobile from "@/components/product/slideshow/ProductSlideshowMobile"
import { titleFont } from "@/config/font"
import { initialData } from "@/seed/seed"
import { notFound } from "next/navigation"
import { Suspense } from "react"

interface Props {
    params: {
        slug : string
    }
}

export default function({params}: Props){
    return(
        <>
            <Suspense fallback={<p>Cargando...</p>}>
                <ProductContent params={params}/>
            </Suspense>
        </>
    )
}

export async function ProductContent({params}: Props){
    const {slug} = await params
    const product = initialData.products.find(product => product.slug === slug)

    if(!product){
        notFound()
    }

    return(
        <div className="mt-5 mb-5 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="col-span-1 md:col-span-2">
                {/**Escritorio */}
                <ProductSlideshow 
                    title={product.title}
                    images={product.images}
                    className="hidden md:block"/>
                {/**Movil */}
                <ProductSlideshowMobile 
                    title={product.title}
                    images={product.images}
                    className="block md:hidden"/>
            </div>

            <div className="col-span-1 px-5 ">
                <h1 className={`${titleFont.className} antialiased font-bold text-xl`}>
                    {product.title}
                </h1>
                <p className="text-lg mb-5">{product.price}</p>

                <SizeSelector 
                    selectedSize={product.sizes[0]}
                    availableSizes={product.sizes}
                />

                <QuantitySelector quantity={1} />


                <button className="bg-blue-600 hover:bg-blue-800 text-white py-2 px-4 rounded transition-all my-5">Agregar al carrito</button>
            
                <h3 className="font-bold text-sm">Descripcion</h3>
                <p className="font-light">{product.description}</p>
            </div>
        </div>
    )
}