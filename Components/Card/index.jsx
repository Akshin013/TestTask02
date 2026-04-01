"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

const CardBlock = ({
  item,
  height,
  pc,
  selected,
  setSelected,
  discount,
  uniqueId,
}) => {
  const isSelected = selected === uniqueId;
  return (
    <div
      onClick={() => setSelected(uniqueId)}
      className={`mb-2 ${height}  border px-4 cursor-pointer transition-colors md:mt-16
          ${isSelected ? "border-[#FFFFFF]" : "bg-[#313637]"}
        ${item.is_best && !isSelected ? "border-amber-400 h-40 rounded-[20px] md:rounded-4xl" : ""}
        ${!isSelected && !item.is_best ? "border-transparent rounded-[20px] md:rounded-4xl" : ""}
      `}
    >
      <div className="flex justify-end">
        <p className="bg-[#FD5656] rounded-b-lg w-12 text-center text-white">
          {discount(item)}%
        </p>
        <p
          className={`${item.is_best ? "text-[#FDB056] ml-3" : "text-[#313637]"}`}
        >
          хит!
        </p>
      </div>

      {pc ? (
        <div className="flex flex-col">
          <p className="text-[18px] text-[#FFFFFF] font-medium">
            {item.period}
          </p>
          <p className="text-[#FDB056] text-[34px] font-semibold">
            {item.price} ₽
          </p>
          <p className="text-[16px] text-[#919191] font-normal line-through">
            {item.full_price} ₽
          </p>
          <p className="text-sm text-white font-normal mt-2">{item.text}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2">
          <div>
            <p className="text-[18px] text-[#FFFFFF] font-medium">
              {item.period}
            </p>
            <p
              className={`${item.is_best ? "text-[#FDB056]" : "text-[#FFFFFF]"} text-[34px] font-semibold`}
            >
              {item.price} ₽
            </p>
            <p className="text-[16px] text-[#919191] font-normal line-through text-center">
              {item.full_price} ₽
            </p>
          </div>
          <div>
            <p className="text-sm text-white font-normal">{item.text}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const index = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchTariffs = async () => {
      try {
        const res = await axios.get(
          "https://t-core.fit-hub.pro/Test/GetTariffs",
        );
        setData(res.data);
        const best = res.data.find((item) => item.is_best);
        if (best) setSelected(best.id);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTariffs();
  }, []);

  const sorted = [...data].sort((a, b) => b.is_best - a.is_best);
  const best = sorted.find((item) => item.is_best);
  const rest = sorted.filter((item) => !item.is_best);

  const discount = (item) =>
    Math.round(((item.full_price - item.price) / item.full_price) * 100);

  return (
    <div>
      {/* МОБИЛЬНАЯ */}
      <div className="md:hidden">
        {sorted.map((item, i) => (
          <CardBlock
            key={i}
            item={item}
            height="h-[140px]"
            pc={false}
            selected={selected}
            uniqueId={i}
            setSelected={setSelected}
            discount={discount}
          />
        ))}
      </div>

      {/* ПК */}
      <div className="hidden md:block ">
        {best && (
          <CardBlock
            item={best}
            pc={false}
            selected={selected}
            setSelected={setSelected}
            discount={discount}
            uniqueId={0}
          />
        )}
        <div className="grid grid-cols-3 gap-2">
          {rest.map((item, i) => (
            <CardBlock
              key={i}
              item={item}
              height="h-[230px]"
              pc={true}
              selected={selected}
              setSelected={setSelected}
              discount={discount}
              uniqueId={i + 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default index;



rm -rf .git
git init
git add .
git commit -m "full project"
git branch -M main
git remote add origin https://github.com/Akshin013/Test-Task.git
git push -u origin main --force