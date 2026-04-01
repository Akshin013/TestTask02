"use client";
import React, { useEffect, useState } from "react";
import man from "@/Images/man.png";
import Card from "@/Components/Card";
import select from "@/Components/Card";

const page = () => {
  const [checked, setChecked] = useState(false);
  const [checkError, setCheckError] = useState(false);
  const [buyPulse, setBuyPulse] = useState(false);

  const handleBuy = () => {
    if (!checked) {
      setCheckError(true);
      return;
    }
    setCheckError(false);
    setBuyPulse(true);
    setTimeout(() => setBuyPulse(false), 1000);
    alert("Покупка!");
    console.log(select);
  };

  return (
    <div className="p-4 xl:px-64">
      <p className="text-[24px] font-bold text-[#FFFFFF] sm:text-[40px]">
        Выбери подходящий для себя{" "}
        <span className="text-amber-300"> тариф</span>
      </p>
      <div className="flex items-center flex-col">
        <div className="flex items-center flex-col lg:grid lg:grid-cols-2">
          <div>
            <img
              src={man.src}
              alt="man"
              className="w-[120px] h-[250px] sm:w-[380px] sm:h-[767px]"
            />
          </div>
          <div>
            <Card />

            <div className="bg-[#2D3233] rounded-[20px] mt-5 flex px-5 py-3.5 justify-center gap-1.5 md:w-[485px]">
              <p className="text-3xl px-3 text-[#FDB056] md:text-4xl">!</p>
              <p className="text-[#FFFFFF] text-[12px] md:text-[16px]">
                Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
                результат, чем за 1 месяц
              </p>
            </div>

            <div className="flex mt-4 gap-4 items-start">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => {
                  setChecked(e.target.checked);
                  if (e.target.checked) setCheckError(false);
                }}
                className={`h-7 w-7 flex-shrink-0 appearance-none rounded cursor-pointer transition-all
                  ${
                    checkError
                      ? "bg-red-500 animate-pulse border border-[#606566]"
                      : "bg-[#232829] border border-[#606566] checked:bg-orange-400 checked:border-orange-400"
                  }`}
              />
              <p
                className={`text-sm leading-snug ${checkError ? "text-red-400" : "text-gray-300"}`}
              >
                Я согласен с{" "}
                <span className="underline cursor-pointer ">
                  офертой рекуррентных платежей
                </span>{" "}
                и{" "}
                <span className="underline cursor-pointer">
                  политикой конфиденциальности
                </span>
              </p>
            </div>

            <button
              onClick={handleBuy}
              className={`bg-[#FDB056] text-lg text-[#191E1F] w-full rounded-[20px] py-5 mt-5 cursor-pointer md:w-[350px]
    ${buyPulse ? "animate-blink" : ""}`}
            >
              Купить
            </button>
            <p className="text-[10px] text-[#9B9B9B] font-normal mt-3 md:text-[14px]">
              Нажимая кнопку «Купить», Пользователь соглашается на разовое
              списание денежных средств для получения пожизненного доступа к
              приложению. Пользователь соглашается, что данные
              кредитной/дебетовой карты будут сохранены для осуществления
              покупок дополнительных услуг сервиса в случае желания
              пользователя.
            </p>
          </div>
        </div>

        <div className="rounded-[20px] border border-[#484D4E] p-3 w-full mt-2.5 md:p-5 md:mt-16">
          <p className="text-lg text-[#81FE95] font-medium bg-[#2D3233] rounded-[30px] px-4 py-3 text-center border border-[#81FE95] md:w-[460px] md:text-[28px]">
            гарантия возврата 30 дней
          </p>
          <p className="text-sm text-[#DCDCDC] font-normal mt-3 w-full md:text-2xl">
            Мы уверены, что наш план сработает для тебя и ты увидишь видимые
            результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
            деньги в течение 30 дней с момента покупки, если ты не получишь
            видимых результатов.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
