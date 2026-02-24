import { useState } from "react";
import Header from "../components/Header";
import FoodCard from "../components/FoodCard";
import useData from "../hooks/useData";

function App() {
  const data = useData();
  const [inpVal, setInpVal] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  function searchFood(e) {
    const value = e.target.value;
    setInpVal(value);
  }

  const filteredData = data?.filter((item) => {
    const matchesType = selectedType === "all" || item.type === selectedType;
    const matchesInput = item.name.toLowerCase().includes(inpVal.toLowerCase());
    return matchesType && matchesInput;
  });

  return (
    <>
      <Header
        inpVal={inpVal}
        searchFood={searchFood}
        setSelectedType={setSelectedType}
      />
      <div className="bg-[url(/images/bg.png)] bg-cover lg:min-h-133.75 min-h-screen">
        <div className="py-20">
          <div className="flex flex-col md:flex-row md:flex-wrap md:justify-center px-5 md:px-0 gap-5 md:mx-auto w-auto lg:w-265">
            <FoodCard data={filteredData} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
