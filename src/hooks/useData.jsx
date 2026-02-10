import React from 'react'
import useAxios from './useAxios'

export default function useData() {
  const {data, loading, error} = useAxios('/data')
  return {
    stats: data,
    isLoading: loading,
    isError: error
  }
    
}
