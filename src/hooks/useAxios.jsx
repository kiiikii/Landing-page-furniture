import { useState, useEffect } from "react";
import axiosiInstance from "../apis/AxiosiInstance";

// * disini useAxios menggunakan parameter url yang kemudian akan dirender menggunakan async yang mengembalikan nilai data, loading, dan error
export default function useAxios(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // * disini ada axiosInstance yang kita buat sebelumnya untuk dipanggil dengan menyesuaikan endpoint api-nya dengan parameter url
        const response = await axiosiInstance.get(url);
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);
  
  return { data, loading, error };
}
