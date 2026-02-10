import React from 'react'
import useAxios from './useAxios'

export default function useHeader() {
  // * ini kita memanggil data yang dari useAxios dengan parameter endpoint url yang disesuaikan sama API-nya
  const {data, loading, error} = useAxios('/header')

  // * lalu akan mengembalikan nilai dari data, loading, dan errornya
  return {
    head: data,
    isloading: loading,
    isError: error
  }
}