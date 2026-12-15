"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useCart } from "./CartProvider";

type Props = {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  compact?: boolean;
};

export default function AddToCart({ id, name, price, unit, image, compact }: Props) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handle = () => {
    add({ id, name, price, unit, image });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handle}
        aria-label={`افزودن ${name} به سبد`}
        className="grid h-9 w-9 place-items-center border-2 border-pine bg-paper text-pine transition-colors hover:bg-persimmon hover:text-white"
      >
        {added ? <Check size={16} /> : <Plus size={16} />}
      </button>
    );
  }

  return (
    <button type="button" onClick={handle} className="btn-solid w-full">
      {added ? (
        <>
          <Check size={17} /> به سبد اضافه شد
        </>
      ) : (
        <>
          <Plus size={17} /> افزودن به سبد
        </>
      )}
    </button>
  );
}
