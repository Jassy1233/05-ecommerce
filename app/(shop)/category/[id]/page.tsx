import { ProductGrid, Title } from "@/components"
import { Product } from "@/interfaces"
import { initialData } from "@/seed/seed"
import { notFound } from "next/navigation"
import { Suspense } from "react"

const products = initialData.products

interface Props {
    params: {
        id: string
    }
}

export default function ({ params }: Props) {
    return (
        <main>
            <Suspense fallback={`Cargando...`}>
                <CategoryContent params={params} />
            </Suspense>
        </main>
    )
}

export async function CategoryContent({ params }: Props) {
    //Lanzar 404 si no es ninguna de las siguientes categoris
    const { id } = await params
    
    const producto = products.filter(product => product.gender === id)
    
    if (id !== 'kid' && id !== 'men' && id !== 'women') {
        notFound();
    }

    const label = {
        'men': 'Hombres',
        'women' : 'Mujeres',
        'kid': 'Niños'
    }

    //Realizar el filtro a las categorias por id


    return (
        <>
            <Title
                title={`Articulos de ${label[id]}`}
                subtitle="Todos los productos"
                className="mb-2"></Title>
            <ProductGrid products={producto} />
        </>
    )
}
