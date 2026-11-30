import brigadeiros from "@/assets/brigadeiros.jpg";
import bolo from "@/assets/bolo-chocolate.jpg";
import brownie from "@/assets/brownie.jpg";
import mousse from "@/assets/mousse.jpg";
import pudim from "@/assets/pudim.jpg";

export type Product = { id: string; name: string; description: string; price: number; image: string };

export const WHATSAPP_NUMBER = "5511999999999";

export const products: Product[] = [
  { id: "brigadeiros", name: "Caixa de Brigadeiros Gourmet", description: "16 unidades em sabores variados.", price: 64.9, image: brigadeiros },
  { id: "bolo", name: "Fatia de Bolo de Chocolate", description: "Três camadas com ganache cremosa.", price: 18.9, image: bolo },
  { id: "brownie", name: "Brownie com Doce de Leite", description: "Casquinha crocante e recheio molhadinho.", price: 12.9, image: brownie },
  { id: "mousse", name: "Mousse de Maracujá", description: "Potinho individual de 180 g.", price: 14.9, image: mousse },
  { id: "pudim", name: "Pudim de Leite", description: "Inteiro, com calda de caramelo.", price: 49.9, image: pudim },
];

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
