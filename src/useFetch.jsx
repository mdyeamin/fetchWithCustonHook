import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const fetchData = async () => {
    const res = await fetch(url);
    const json = await res.json();
    setData(json);
  };
  useEffect(() => {
    fetchData();
  }, [url]);
  return data;
};

export default useFetch;
