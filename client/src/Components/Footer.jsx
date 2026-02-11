export default function Footer() {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-10 w-full text-slate-500 bg-white">
      
      {/* top */}
      <div className="flex flex-col md:flex-row justify-between gap-10 border-b border-gray-200 pb-8">

        {/* logo + desc */}
        <div className="max-w-sm">
          <h1 className="text-xl font-semibold text-slate-800">
            Quick<span className="text-[#00DA83]">.Ai</span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed">
            Remove image backgrounds instantly using AI.
            Fast, clean, and professional results for creators,
            businesses, and marketers.
          </p>
        </div>

        {/* links */}
        <div className="flex flex-1 justify-start md:justify-end gap-16">

          <div>
            <h2 className="font-semibold mb-4 text-slate-800">Product</h2>
            <ul className="text-sm space-y-2">
              <li><a className="hover:text-[#00DA83]" href="#">Background Remover</a></li>
              <li><a className="hover:text-[#00DA83]" href="#">AI Tools</a></li>
              <li><a className="hover:text-[#00DA83]" href="#">Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4 text-slate-800">Company</h2>
            <ul className="text-sm space-y-2">
              <li><a className="hover:text-[#00DA83]" href="#">About</a></li>
              <li><a className="hover:text-[#00DA83]" href="#">Contact</a></li>
              <li><a className="hover:text-[#00DA83]" href="#">Privacy Policy</a></li>
            </ul>
          </div>

          {/* newsletter */}
          <div className="max-w-xs">
            <h2 className="font-semibold text-slate-800 mb-4">
              Subscribe
            </h2>
            <p className="text-sm mb-3">
              Get product updates and AI tips straight to your inbox.
            </p>

            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="h-9 w-full px-3 text-sm border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-[#00DA83]"
              />
              <button className="h-9 px-4 text-sm text-white rounded-md
                bg-linear-to-r from-[#00DA83] to-[#009BB3]">
                Join
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* bottom */}
      <p className="py-5 text-center text-xs md:text-sm text-gray-400">
        © {new Date().getFullYear()} Quick.Ai — All rights reserved.
      </p>
    </footer>
  )
}
