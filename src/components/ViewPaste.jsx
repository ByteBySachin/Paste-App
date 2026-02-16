import { Copy } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const ViewPaste = () => {
  const { id } = useParams();

  console.log(id)

  const pastes = useSelector((state) => state.paste.pastes);

  // Filter pastes based on search term (by title or content)
  const paste = pastes.filter((paste) => paste._id === id)[0];

  console.log("Paste->",paste);
  
  if (!paste) {
    return (
      <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
        <div className="text-center text-white text-2xl">Paste not found</div>
      </div>
    );
  }
  
  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-6 items-start">
        <input
          type="text"
          placeholder="Title"
          value={paste.title || ""}
          disabled
          className="w-full text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 focus:outline-none glass-effect"
        />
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
                  navigator.clipboard.writeText(paste.content || "");
                  toast.success("Copied to Clipboard");
                }}
              >
                <Copy className="text-white group-hover:text-emerald-400 transition-colors duration-300" size={20} />
              </button>
            </div>
          </div>

          {/* TextArea */}
          <textarea
            value={paste.content || ""}
            disabled
            placeholder="Write Your Content Here...."
            className="w-full p-4 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-0 break-words whitespace-pre-wrap resize-none"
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

export default ViewPaste;
