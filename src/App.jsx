import React, { useEffect, useState } from "react";
import { FaCloudDownloadAlt, FaCopy } from "react-icons/fa";
import "animate.css";
import { ToastContainer, toast } from "react-toastify";
const data = [
  {
    label: "Illustration",
    value: "illustration",
    url: `https://api.dicebear.com/7.x/avataaars/svg?seed=`,
  },
  {
    label: "Cartoon",
    value: "cartoon",
    url: `https://api.dicebear.com/7.x/adventurer/svg?seed=`,
  },
  {
    label: "Sketchy",
    value: "sketchy",
    url: `https://api.dicebear.com/7.x/croodles/svg?seed=`,
  },
  {
    label: "Robots",
    value: "robots",
    url: `https://api.dicebear.com/7.x/bottts/svg?seed=`,
  },
  {
    label: "Art",
    value: "art",
    url: `https://api.dicebear.com/7.x/pixel-art/svg?seed=`,
  },
  {
    label: "Male",
    value: "male",
    url: `https://randomuser.me/api/portraits/men/`,
  },
  {
    label: "Women",
    value: "women",
    url: `https://randomuser.me/api/portraits/women/`,
  },
];
const App = () => {
  const [src, setSrc] = useState(null);
  const [option, setOption] = useState("male");

  const numForPerson = () => {
    const v = Math.floor(Math.random() * 99) + 1;
    return v;
  };
  const generate = () => {
    const val = data.find((item) => item.value == option);

    if (option == "male" || option == "female") {
      setSrc(`${val.url}${numForPerson()}.jpg`);
    } else {
      const num = Date.now();
      setSrc(`${val.url}${num}`);
    }
  };

  useEffect(() => {
    generate();
  }, [option]);

  const onchangeOption = (e) => {
    const value = e.target.value;
    setOption(value);
  };

  const copy = (copyUrl) => {
    navigator.clipboard.writeText(copyUrl);
    toast.success("Copy URL Successfully...", { position: "top-center" });
  };

  const download = (url) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = `${Date.now()}.jpg`;
    a.click();
    a.remove();
  };

  return (
    <div
      className="
    animate__animated animate__fadeIn
    overflow-hidden min-h-screen bg-linear-to-br from-slate-900  via-slate-800 to-slate-900 flex justify-center items-center"
    >
      <div className="text-white  max-w-md w-full rounded shadow backdrop-blur-xl border border-slate-700 p-5 flex flex-col items-center  animate__animated animate__slideInUp">
        <img
          src={src || "review-2.png"}
          className="w-32 h-32 rounded-full shadow-md border-4 border-slate-700 object-cover"
        />
        <div className="text-center my-4">
          <h1 className="text-3xl capitalize tracking-wide font-medium py-1">
            Avatar Generator
          </h1>
          <p className="text-slate-300 capitalize">
            generate unlimited avatars for your project
          </p>
        </div>
        <select
          className="bg-slate-900/50 w-full p-3 rounded-xl mb-3 outline-none"
          value={option}
          onChange={onchangeOption}
        >
          {data.map((item, index) => {
            return (
              <option value={item.value} key={index}>
                {item.label}
              </option>
            );
          })}
        </select>

        {/* URL Copy  */}
        <div
          className="
        bg-slate-900/50 w-full p-3 rounded-xl mb-3
        "
        >
          {src}
        </div>

        {/* buttons */}
        <div className="flex w-full gap-4">
          <button
            className="flex-1 bg-linear-to-r from-orange-500 to-orange-800 font-medium py-2 rounded-lg hover:scale-105 transition-all duration-300"
            onClick={generate}
          >
            Change
          </button>
          <button
            className="flex-1 flex items-center justify-center gap-2 bg-linear-to-r from-green-500 to-green-800 font-medium py-2 rounded-lg hover:scale-105 transition-all duration-300 "
            onClick={() => download(src)}
          >
            <FaCloudDownloadAlt />
            Download
          </button>
          <button
            className="flex-1 bg-linear-to-r from-blue-500
           flex items-center justify-center gap-2
          to-blue-800 font-medium py-2 rounded-lg hover:scale-105 transition-all duration-300"
            onClick={() => copy(src)}
          >
            <FaCopy />
            Copy
          </button>
        </div>
      </div>
      <ToastContainer className="toastify" />
    </div>
  );
};

export default App;
