import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const API_URL = "https://fakestoreapi.com";


export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/products`);
      return res.data;
    },
  });
};


export const useProductById = (id) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/products/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
};


export const useCart = () => {
  return useQuery({
    queryKey: ["cart"],
    queryFn: () => [],
    staleTime: Infinity,
  });
};


export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (product) => product,

    onSuccess: (product) => {
      queryClient.setQueryData(["cart"], (oldCart = []) => {
        const existing = oldCart.find((p) => p.id === product.id);

        if (existing) {
          return oldCart.map((p) =>
            p.id === product.id
              ? { ...p, quantity: p.quantity + 1 }
              : p
          );
        }

        return [...oldCart, { ...product, quantity: 1 }];
      });
    },
  });
};

