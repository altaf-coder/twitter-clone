import axios from "axios";
const fetcher = (url: string) => axios.get(url).then((res) => res.data);
// console.log("url", fetcher);
export default fetcher;
