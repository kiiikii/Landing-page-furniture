import axios from "axios"

// * disini untuk memanggil instace dari axiosnya yang nantinya akan dipanggil terus menerus di dalam custom hooksnya
// * disitu juga ada timeout untuk pemanggilan apinya
// * untuk config headers itu seperti labelnya jadi dia memberitahu ke server jenis data apa yang dikirim dan yang boleh dilihat
const axiosiInstance = axios.create({
  baseURL: 'https://lumoshive-api-furniture.vercel.app/api',
  timeout: 3000,
  headers: {'Content-Type': 'application/json'}
})

// ? interceptor disini berperan sebagai satpam yang mencegat dulu setiap request ato response sebelum sampai ke tujuannya
// ? jadi ini digunakan untuk logging atau handling error secara global
axiosiInstance.interceptors.response.use(
  (ress) => ress,
  (error) => {
    console.error('API Error:', error.ress?.data || error.message)
    return Promise.reject(error)
  }
)

export default axiosiInstance

