import { Copy, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updatePastes } from "../redux/pasteSlice";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [value, setValue] = useState("");
  const [title, setTitle] = useState("");
  const [searchParams, setSearchParams] = useSearchParams(); // Destructure useSearchParams
  const pasteId = searchParams.get("pasteId"); // Get pasteId from the search params
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const createPaste = () => {
    const paste = {
      title: title,
      content: value,
      _id:
        pasteId ||
        Date.now().toString(36) + Math.random().toString(36).substring(2),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      // If pasteId is present, update the paste
      dispatch(updatePastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");

    // Remove the pasteId from the URL after creating/updating a paste
    setSearchParams({});
  };

  const resetPaste = () => {
    setTitle("");
    setValue("");
    setSearchParams({});
    // navigate("/");
  };

  useEffect(() => {
    if (pasteId) {
      const paste = pastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, pastes]);


  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-6 items-start">
        <div className="w-full flex flex-row gap-x-4 justify-between items-center">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            // Dynamic width based on whether pasteId is present
            className={`${
              pasteId ? "w-[80%]" : "w-[85%]"
            } text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#0C7779] focus:border-transparent transition-all duration-300 glow-effect-hover`}
          />
          <button
            className="text-white bg-gradient-to-r from-[#0C7779] to-[#14A0A2] hover:from-[#0A5F61] hover:to-[#0C7779] focus:ring-4 focus:ring-[#0C7779]/30 font-medium rounded-lg text-sm px-6 py-3 shadow-lg glow-effect-hover transition-all duration-300 transform hover:scale-105"
            onClick={createPaste}
          >
            {pasteId ? "Update Paste" : "Create My Paste"}
          </button>

        {pasteId &&  <button
            className="text-white bg-gradient-to-r from-slate-600 to-slate-500 hover:from-slate-700 hover:to-slate-600 focus:ring-4 focus:ring-slate-300 font-medium rounded-lg text-sm px-4 py-3 shadow-lg glow-effect-hover transition-all duration-300 transform hover:scale-105"
            onClick={resetPaste}
          >
            <PlusCircle size={20} />
          </button>}
        </div>

        <div
          className={`w-full flex flex-col items-start relative rounded-xl glass-effect backdrop-blur-xl shadow-2xl overflow-hidden border border-white/20`}
        >
          <div
            className={`w-full rounded-t flex items-center justify-between gap-x-4 px-4 py-3 border-b border-white/10 bg-gradient-to-r from-[#0C7779]/20 to-[#14A0A2]/20`}
          >
            <div className="w-full flex gap-x-[6px] items-center select-none group">
              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(255,95,87)] shadow-lg" />

              <div
                className={`w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(254,188,46)] shadow-lg`}
              />

              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(45,200,66)] shadow-lg" />
            </div>
            {/* Circle and copy btn */}
            <div
              className={`w-fit rounded-t flex items-center justify-between gap-x-4 px-4`}
            >
              {/*Copy  button */}
              <button
                className={`flex justify-center items-center transition-all duration-300 ease-in-out group hover:scale-110`}
                onClick={() => {
                  navigator.clipboard.writeText(value);
                  toast.success("Copied to Clipboard", {
                    position: "top-right",
                  });
                }}
              >
                <Copy className="text-white group-hover:text-emerald-400 transition-colors duration-300" size={20} />
              </button>
            </div>
          </div>

          {/* TextArea */}
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Write Your Content Here...."
            className="w-full p-4 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-0 focus:outline-none resize-none break-words whitespace-pre-wrap"
            style={{
              caretColor: "#fff",
            }}
            rows={20}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
