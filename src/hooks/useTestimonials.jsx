import React from 'react'
import useAxios from './useAxios'

export default function useTestimonials() {
  return useAxios("/testimonials", {
    select: (res) => res?.data || res
  })
}
