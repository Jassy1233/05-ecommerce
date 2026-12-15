import { notFound } from "next/navigation"
import { Suspense } from "react"

interface Props {
    params: {
        id: string
    }
}

export default function ({ params }: Props) {
    return (
        <main>
            <h1>Category Page</h1>

            <Suspense fallback={`Cargando...`}>
                <CategoryContent params={params} />
            </Suspense>
        </main>
    )
}

export async function CategoryContent({ params }: Props) {
    const { id } = await params
    if (id !== 'kids' && id !== 'men' && id !== 'women') {
        notFound();
    }
    return (
        <></>
    )
}
