import React from "react";
import useAxios from "./useAxios";

export default function useCategory() {
  return useAxios("/category", {
    select: (res) => {
      const result = res?.data?.category || res?.category || [];
      return Array.isArray(result) ? result : []  
    },
  });
}
