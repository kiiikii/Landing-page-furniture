import React from "react";
import useAxios from "./useAxios";

export default function useHeader() {
  return useAxios("/header", {
    select: (res) => res?.data || res,
  });
}
