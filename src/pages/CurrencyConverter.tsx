import { useState, useEffect } from "react";

function CurrencySelect(props: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-navy">
      {props.label}
      <select
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className="border rounded-lg p-2"
      >
        <option value="ILS">شيكل</option>
        <option value="JOD">دينار أردني</option>
        <option value="USD">دولار أمريكي</option>
        <option value="EUR">يورو (هولندا)</option>
        <option value="TRY">ليرة تركية</option>
        <option value="SAR">ريال سعودي</option>
        <option value="CNY">يوان صيني</option>
        <option value="CAD">دولار كندي</option>
      </select>
    </label>
  );
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("ILS");
  const [to, setTo] = useState("JOD");
  const [rates, setRates] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/ILS")
      .then((response) => response.json())
      .then((data) => setRates(data.rates));
  }, []);

  let result = "";
  if (amount !== "" && rates[from]) {
    result = ((Number(amount) / rates[from]) * rates[to]).toFixed(2);
  }

  return (
    <div>
      <div className="bg-navy text-white text-center p-8">
        <h1 className="text-4xl font-bold">محول العملات</h1>
      </div>

      <div className="bg-white rounded-xl shadow p-6 my-6 max-w-md mx-auto flex flex-col gap-4">
        <input
          type="number"
          placeholder="اكتب المبلغ"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border rounded-lg p-2"
        />

        <CurrencySelect label="من" value={from} onChange={setFrom} />
        <CurrencySelect label="إلى" value={to} onChange={setTo} />

        <p className="text-navy text-2xl font-bold text-center">
          {result} {result && to}
        </p>

        <a
          href="https://www.exchangerate-api.com"
          className="text-ocean underline text-sm text-center"
        >
          Rates By Exchange Rate API
        </a>
      </div>
    </div>
  );
}
