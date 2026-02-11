import React, { useRef } from "react";
import { Upload, Wand2, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const AiTools = ({ lastImage }) => {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleUpload = () => {
    fileInputRef.current.click();
  };

  const handleRemoveBg = () => {
    navigate("/ai/remove-background"); // your bg remover route
  };

  const handleDownload = () => {
    if (!lastImage) {
      toast.error("No image available to download");
      return;
    }

    const link = document.createElement("a");
    link.href = lastImage;
    link.download = "bg-removed.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="w-full bg-white py-20 px-6 sm:px-12 xl:px-32">
      <div className="max-w-6xl mx-auto text-center">

        {/* Hidden input */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          hidden
        />

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800">
          Steps to remove background <br className="hidden sm:block" />
          image in seconds
        </h2>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Upload */}
          <div
            onClick={handleUpload}
            className="cursor-pointer bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md transition"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EDE9FE] flex items-center justify-center">
              <Upload className="w-5 h-5 text-[#7C3AED]" />
            </div>

            <h3 className="mt-4 font-semibold text-gray-800">
              Upload image
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Upload any image you want to remove background from.
            </p>
          </div>

          {/* Remove background */}
          <div
            onClick={handleRemoveBg}
            className="cursor-pointer bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md transition"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EDE9FE] flex items-center justify-center">
              <Wand2 className="w-5 h-5 text-[#7C3AED]" />
            </div>

            <h3 className="mt-4 font-semibold text-gray-800">
              Remove background
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              AI automatically removes background in seconds.
            </p>
          </div>

          {/* Download */}
          <div
            onClick={handleDownload}
            className="cursor-pointer bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md transition"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EDE9FE] flex items-center justify-center">
              <Download className="w-5 h-5 text-[#7C3AED]" />
            </div>

            <h3 className="mt-4 font-semibold text-gray-800">
              Download image
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Download your background-removed image instantly.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AiTools;
