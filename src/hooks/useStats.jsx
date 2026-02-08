import React from "react";
import useAxios from "./useAxios";

export default function useStats() {
  return useAxios("/data", {
    select: (res) => {
      const rawData = res?.data || res;

      if (!rawData) return [];

      return [
        { value: rawData.experience || '0', label: "Year \nExperience" },
        { value: rawData.country || '0', label: "Opened in\nthe country" },
        { value: rawData.sold || '0', label: "Furniture\nsold" },
        { value: rawData.variant || '0', label: "Variant\nFurniture" },
      ];
    },
  });
}
