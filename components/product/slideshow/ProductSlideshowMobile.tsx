'use client'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Thumbs, Navigation, Autoplay, Pagination } from 'swiper/modules'

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';

// Import Swiper styles
import './slideshow.css';

import Image from 'next/image';

interface Props {
    images: string[]
    title: string
    className?: string
}

export default ({ images, title, className }: Props) => {
    return (
        <div className={className}>

            <Swiper
                style={{
                    width: '100vw',
                    height: '500px'
                }}
                pagination
                autoplay={
                    {
                        delay: 2500
                    }
                }
                modules={[FreeMode,  Autoplay, Pagination]}
                className="mySwiper2"
            >
                {
                    images.map(image => (
                        <SwiperSlide key={image}>
                            <Image
                                src={`/products/${image}`}
                                width={600}
                                height={500}
                                alt={title}
                                className='object-fill'>

                            </Image>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>
    );
};