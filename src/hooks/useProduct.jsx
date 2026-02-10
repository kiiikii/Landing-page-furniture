import React from 'react'
import useAxios from './useAxios'

/** 
 * * untuk di endpoint product ini cukup beda 
 * * karena kalau dilihat di api-nya itu ada 20 item yang dilimit di 5 saja
 * * nah disini kita tampilkan semua lalu di pagination
**/ 

// * disini useProduct memiliki 2 parameter page & limit
export default function useProduct(page = 1, limit = 5) {

  // ? nah untuk disini kita sesuaikan dengan yang ada di api 
  // ? namun untuk page dan limit akan mengambil dari parameternya useProduct
  const {data, loading, error} = useAxios(`/products?page=${page}&limit=${limit}`)

  // * lalu disini nantinya akan di parsing kedalam dari array kedalam object
  // * terus kita bisa map nantinya untuk datanya
  return {
    products: data?.products || [],

    // ? meta ini sebuah pembungkus saja supaya mudah dalam penyampaiannya
    // * kita ibaratkan misal product ini pasar, maka meta ini kaya papan informasinya
    meta: {
      totalItems: data?.totalItems,
      totalPages: data?.totalPages,
      currentPages: data?.currentPages
    },
    isLoading: loading,
    isError: error
  }
}
