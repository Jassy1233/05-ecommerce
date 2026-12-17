import Image from "next/image";
import { titleFont } from "../../config/font";
import { Pagination, ProductGrid, Title } from "@/components";
import { getPaginatedProductsWithImages } from "@/actions";
import { redirect } from "next/navigation";

interface Props {
  searchParams:{
    page?: string;
  }
}

export default async function HomePage({searchParams}: Props) {

  const params = await searchParams;

  const page = params.page ? parseInt(params.page) : 1
  
  const {products, currentPage, totalPages} = await getPaginatedProductsWithImages({page});

  if(products.length === 0){
    redirect('/')
  }

  console.log(products.length)

  return (
    <>
      <Title
      title="Tienda"
      subtitle="Todos los productos"
      className="mb-2"></Title>
      <ProductGrid products={products}/>
      <Pagination totalPage={totalPages}/>
    </>
  );
}
