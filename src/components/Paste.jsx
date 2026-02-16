import { Calendar, Copy, Eye, PencilLine, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react"; // Import useState
import { removeFromPastes } from "../redux/pasteSlice";
import { FormatDate } from "../utlis/formatDate";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState(""); // State to hold the search term

  const handleDelete = (id) => {
    dispatch(removeFromPastes(id));
  };

  // Filter pastes based on search term (by title or content)
  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-6">
        {/* Search */}
        <div className="w-full flex gap-3 px-4 py-3 rounded-xl glass-effect backdrop-blur-xl border border-white/20 mt-6 shadow-lg glow-effect-hover">
          <input
            type="search"
            placeholder="Search paste here..."
            className="focus:outline-none w-full bg-transparent text-white placeholder:text-white/50"
            value={searchTerm} // Bind the input to searchTerm state
            onChange={(e) => setSearchTerm(e.target.value)} // Update searchTerm on input change
          />
        </div>

        {/* All Pastes */}
        <div className="flex flex-col glass-effect backdrop-blur-xl border border-white/20 py-6 rounded-xl shadow-2xl">
          <h2 className="px-6 text-4xl font-bold border-b border-white/10 pb-4 text-white text-gradient">
            All Pastes
          </h2>
          <div className="w-full px-6 pt-6 flex flex-col gap-y-5">
            {filteredPastes.length > 0 ? (
              filteredPastes.map((paste) => (
                <div
                  key={paste?._id}
                  className="glass-effect backdrop-blur-md border border-white/20 w-full gap-y-6 justify-between flex flex-col sm:flex-row p-5 rounded-xl shadow-lg glow-effect-hover transition-all duration-300 hover:scale-[1.02]"
                >
                  {/* heading and Description */}
                  <div className="w-[50%] flex flex-col space-y-3">
                    <p className="text-2xl font-semibold text-white">{paste?.title}</p>
                    <p className="text-sm font-normal line-clamp-3 max-w-[80%] text-white/70 break-words whitespace-pre-wrap">
                      {paste?.content}
                    </p>
                  </div>

                  {/* icons */}
                  <div className="flex flex-col gap-y-4 sm:items-end">
                    <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                      <button
                        className="p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-[#0C7779]/30 group hover:border-[#0C7779] transition-all duration-300 hover:scale-110"
                        // onClick={() => toast.error("Not working")}
                      >
                        <a href={`/?pasteId=${paste?._id}`}>
                          <PencilLine
                            className="text-white group-hover:text-[#14A0A2] transition-colors duration-300"
                            size={20}
                          />
                        </a>
                      </button>
                      <button
                        className="p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-red-600/30 group hover:border-red-500 transition-all duration-300 hover:scale-110"
                        onClick={() => handleDelete(paste?._id)}
                      >
                        <Trash2
                          className="text-white group-hover:text-red-300 transition-colors duration-300"
                          size={20}
                        />
                      </button>

                      <button className="p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-slate-600/30 group hover:border-slate-500 transition-all duration-300 hover:scale-110">
                        <a href={`/pastes/${paste?._id}`} target="_blank">
                          <Eye
                            className="text-white group-hover:text-slate-300 transition-colors duration-300"
                            size={20}
                          />
                        </a>
                      </button>
                      <button
                        className="p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-emerald-600/30 group hover:border-emerald-500 transition-all duration-300 hover:scale-110"
                        onClick={() => {
                          navigator.clipboard.writeText(paste?.content);
                          toast.success("Copied to Clipboard");
                        }}
                      >
                        <Copy
                          className="text-white group-hover:text-emerald-300 transition-colors duration-300"
                          size={20}
                        />
                      </button>
                    </div>

                    <div className="gap-x-2 flex text-white/70">
                      <Calendar className="text-white/70" size={20} />
                      <span className="text-sm">{FormatDate(paste?.createdAt)}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-2xl text-center w-full text-white/50 py-8">
                No Data Found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paste;
