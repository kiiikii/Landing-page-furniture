import React from 'react'
import useAxios from './useAxios'

export default function useCategory() {
  const {data, loading, error} = useAxios('/category')
  return {
    cats: data?.category || [],
    isLoading: loading,
    isError: error
  }
}
