export const generatePagination = (currentPage: number, totalPages: number) => {
    //Si el numero total de paginas es 7 o menos
    //mostrar las paginas sin puntos suspensivos

    if(totalPages <= 7){
        return Array.from({length: totalPages}, (_, i) => i + 1)
    }

    //Si la página actual está entre las primeras 3 páginas
    //mostrar las primeras 3, puntos suspensivos, y las ultimas 2
    if(currentPage <= 3){
        return [1,2,3, '...', totalPages -1, totalPages]
    }

    //Si la pagina actual está entr las 3 ultimas paginas
    //mmostrar las 2 primeras, puntos suspensivos, las ultimas 3

    if(currentPage >= totalPages - 2){
        return [1,2, '...', totalPages - 2, totalPages - 1, totalPages]
    }

    //Si la pagina actual está en otro lugar medio
    //mostrar la primera pagina, puntos suspensivos, la pagina actual y vecinos

    return [
        1,
        '...',
        currentPage - 1,
        currentPage,
        currentPage + 1,
        '...',
        totalPages
    ]
}