import React, { useState } from 'react'
import axiosiInstance from '../apis/AxiosiInstance'

// * karna untuk bgian post ini berbeda dengan yang lain jadi ini dibuat async yang baru dengan method post
export default function useSubs() {
  // * jadi kita deklarasi dulu untuk loading dan errornya 
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // * lalu disini nantinya akan menangani method post yang dimana akan mengirimkan parameter email 
  const subs = async (email) => {
    setLoading(true)
    setError(null)

    try {
      const rspnd = await axiosiInstance.post('/subscribe', {email})
      return rspnd.data
    } catch (err) {
      setError(err.rspnd?.data?.message || "Gagal Subscribe")
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {subs, loading, error}
}
