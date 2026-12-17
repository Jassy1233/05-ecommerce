import { getPaginatedProductsWithImages } from "@/actions"
import { Pagination, ProductGrid, Title } from "@/components"
import { initialData } from "@/seed/seed"
import { notFound, redirect } from "next/navigation"
import { Suspense } from "react"
import { Gender } from '@/app/generated/prisma/client'

const products = initialData.products

interface Props {
    params: {
        gender: string
    },
    searchParams:{
        page?: string
    }
}

export default function ({ params, searchParams }: Props) {
    return (
        <main>
            <Suspense fallback={`Cargando...`}>
                <CategoryContent params={params} searchParams={searchParams} />
            </Suspense>
        </main>
    )
}

export async function CategoryContent({ params, searchParams }: Props) {
    //Lanzar 404 si no es ninguna de las siguientes categoris
    const { gender } = await params

    const page = searchParams.page ? parseInt(searchParams.page) : 1;

    const { products, currentPage, totalPages } = await getPaginatedProductsWithImages({
        page,
        gender: gender as Gender
    })
    
    if(products.length === 0){
        redirect(`/gender/${gender}`)
    }

    const producto = products.filter(product => product.gender === gender)
    
    if (gender !== 'kid' && gender !== 'men' && gender !== 'women') {
        notFound();
    }

    const label: Record<string, string> = {
        'men': 'Hombres',
        'women' : 'Mujeres',
        'kid': 'Niños'
    }

    //Realizar el filtro a las categorias por gender


    return (
        <>
            <Title
                title={`Articulos de ${label[gender]}`}
                subtitle="Todos los productos"
                className="mb-2"></Title>
            <ProductGrid products={producto} />
            <Pagination totalPage={totalPages} />
        </>
    )
}
