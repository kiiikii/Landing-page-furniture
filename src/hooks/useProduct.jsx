import React from 'react'
import useAxios from './useAxios'

export default function useProduct(page = 1) {
  return useAxios(`/products?page=${page}&limit=8`, {
    select: (res) => {
      return res?.data || res
    }
  })
}
