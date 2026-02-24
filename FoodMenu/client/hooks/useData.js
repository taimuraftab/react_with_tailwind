import { useState, useEffect } from "react";

function useData() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("http://localhost:9000/")
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.log(`Error in fetching data ${err}`));
  }, []);
  return data;
}

export default useData;
