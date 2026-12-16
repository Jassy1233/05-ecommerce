import { Product } from "@/interfaces"

interface Props {
    params: Product[]
}

export default function({ params }: Props){
    return(
        <div>
            <h1>Cart Page</h1>
        </div>
    )
}