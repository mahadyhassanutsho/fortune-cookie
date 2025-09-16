import { use, useState, useEffect, Suspense } from "react";

function LoadingSpinner({ loadingMessage }) {
  return (
    <div className="flex flex-col items-center mt-6">
      <div className="w-12 h-12 border-4 border-orange-300 border-t-orange-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-orange-700 font-semibold">{loadingMessage}</p>
    </div>
  );
}

function Typewritten({ text, speed }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, speed);
  }, [speed, text]);

  return <span>{displayed}</span>;
}

function Fortune({ fortunePromise }) {
  const fortune = use(fortunePromise);

  return (
    <p className="mt-6 text-lg font-semibold text-center max-w-md bg-white p-6 rounded-2xl shadow-lg border-2 border-orange-300 text-orange-800">
      🥠 <Typewritten text={fortune.reading} speed={60} /> ✨
    </p>
  );
}

export default function App() {
  const [gen, setGen] = useState(0);

  const crackCookie = () => {
    setGen((gen) => gen + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-orange-100">
      <h1 className="text-3xl font-bold mb-6">🥠 Fortune Cookie</h1>

      <button
        onClick={crackCookie}
        className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl shadow-md hover:bg-orange-600 transition cursor-pointer"
      >
        Crack Cookie 🍪
      </button>

      <Suspense
        fallback={<LoadingSpinner loadingMessage={"Cracking the cookie..."} />}
      >
        <Fortune key={gen} fortunePromise={fetchFortune()} />
      </Suspense>
    </div>
  );
}

async function fetchFortune() {
  const response = await fetch(
    "https://cors-anywhere.herokuapp.com/https://www.eightballapi.com/api"
  );
  const fortune = await response.json();
  return fortune;
}
