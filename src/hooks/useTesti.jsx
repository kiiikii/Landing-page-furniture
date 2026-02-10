import React from "react";
import useAxios from "./useAxios";

// * disini kita beri parameter page yang dimana ituu munculin 1 saja
export default function useTesti(page = 1) {
  // * disini kita limit 1 karna kalau testimonials biasanya satu"
  const { data, loading, error } = useAxios(
    `/testimonials?page=${page}&limit=1`,
  );

  return {
    // ? karna limitnya kita set 1,
    // ? jadi kita ambil index paling awal supaya mudah dipakai
    testimonials: data?.testimonials?.[0] || null,

    // ? meta ini sebuah pembungkus saja supaya mudah dalam penyampaiannya
    // * kita ibaratkan misal si testimonial ini pasar, maka meta ini kaya papan informasinya
    meta: {
      totalItems: data?.totalItems,
      totalPage: data?.totalPage,
      currentPage: data?.currentPage,
    },
    isLoading: loading,
    isError: error,
  };
}
