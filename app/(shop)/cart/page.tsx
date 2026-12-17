import { Title } from "@/components";
import { initialData } from "@/seed/seed";
import Image from "next/image";
import Link from "next/link";
import { QuantitySelector } from '../../../components/product/quantity-selector/QuantitySelector';
import { redirect } from "next/navigation";

const productsInCart = [
    initialData.products[0],
    initialData.products[1],
    initialData.products[2],
]

export default function CartPage() {

    if (productsInCart.length <= 0) {

        redirect('/empty')
    }

    return (
        <div className="flex justify-center items-center mb-72 px-10 sm:px-0">
            <div className="flex flex-col w-[1000px]">

                <Title
                    title='Carrito' />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

                    {/**Carrito */}

                    <div className="flex flex-col mt-5">
                        <span className="text-xl">Agregar más items</span>
                        <Link href={'/'} className="underline mb-5">Continua comprando</Link>


                        {/**Items */}

                        {
                            productsInCart.map(producto => (
                                <div key={producto.slug} className="flex mb-5">
                                    <Image src={`/products/${producto.images[0]}`}
                                        width={100}
                                        height={100}
                                        alt={producto.title}
                                        className="mr-5" />

                                    <div>
                                        <p>{producto.title}</p>
                                        <p>{producto.price}</p>
                                        <QuantitySelector quantity={3} />

                                        <button className="underline mt-3">Remove</button>
                                    </div>
                                </div>

                            ))
                        }
                    </div>
                    {/**Checkout */}
                    <div className="bg-white rounded-xl shadow-xl p-7">
                        <h2 className="text-2xl mb-2">Resumen de orden</h2>
                        <div className="grid grid-cols-2">
                            <span>Nº Productos</span>
                            <span className="text-right">3 articulos</span>
                            <span>Subtotal</span>
                            <span className="text-right">$ 100</span>
                            <span>Impuestos (15%)</span>
                            <span className="text-right">$ 100</span>
                            <span className="mt-5 text-2xl">Total:</span>
                            <span className="mt-5 text-2xl text-right">$ 100</span>
                        </div>

                        <div className="mt-5 mb-2 w-full">
                            <Link
                                className="flex bg-blue-600 hover:bg-blue-800 text-white py-2 px-4 rounded transition-all justify-between"
                                href={"/checkout/address"}>
                                Checkout
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}