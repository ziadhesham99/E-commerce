import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { makeApiCall } from '@/makeApiCall.tsx';

interface ProductCardProps {
  productId?: string;
  itemId?: string;
  image?: string;
  price?: string;
  title?: string;
  discount?: string;
}
export default function ProductCard({
  productId,
  itemId,
  image,
  price,
  title,
  discount,
}: ProductCardProps) {
  const navigate = useNavigate();
  let disabled = false;
  const handleToggleWishlist = (productId, itemId) => {
    disabled = true;
    makeApiCall({
      method: 'POST',
      url: '/wishlist',
      data: { productId: productId, itemId: itemId },
      auth: true,
    })
      .then(() => {})
      .finally(() => {
        disabled = false;
      });
  };

  return (
    <Card
      className="w-full cursor-pointer shrink-0 group m-2 relative border-none overflow-hidden text-sm sm:text-md md:text-lg bg-l-sbg dark:bg-d-sbg "
      key={productId}
    >
      <figure>
        <div
          className={` absolute top-3 end-3 z-20`}
          onClick={() => {
            handleToggleWishlist(productId, itemId);
          }}
        >
          <Button
            size="icon"
            disabled={disabled}
            className="  pointer-events-auto bg-l-btnHover/50 dark:bg-stone-500/60 rounded-full hover:bg-l-btnHover dark:hover:bg-d-btnHover"
          >
            <HeartIcon className="size-4" />
          </Button>
        </div>
        <img
          className="aspect-square w-full"
          onClick={() =>
            navigate(`/products/product?id=${productId}&item=${itemId}`)
          }
          src={image || ''}
          alt={title}
          width={300}
          height={500}
        />
      </figure>
      <CardContent
        className="p-0 flex"
        onClick={() =>
          navigate(`/products/product?id=${productId}&item=${itemId}`)
        }
      >
        <div className="grid  w-full ">
          <div>
            <p className={'font-semibold text-lg truncate w-full '}>{title}</p>
          </div>
          <p>{price} EGP</p>
        </div>
      </CardContent>
      <CardFooter className="p-0">
        <Button className="w-full bg-l-btn dark:bg-d-btn/30 hover:bg-l-btnHover dark:hover:bg-d-btnHover">
          Buy Now
        </Button>
      </CardFooter>
    </Card>
  );
}
