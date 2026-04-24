import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="flex h-screen overflow-hidden">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-[24.5%] relative h-full">
        <Image
          src="/img/kani.png"
          alt="Loklok Creator Center"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-purple-900/10"></div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-1 items-center justify-center bg-[#f5f5f7]">

        {/* CARD */}
        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-100">

          <div className="w-full max-w-md px-6 py-8">

            {/* TITLE */}
            <h2 className="text-4xl font-sans font-bold text-gray-900 mb-10 leading-tight">
              Loklok <br /> Creator Center
            </h2>

            {/* FORM */}
            <form className="space-y-6">

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  e-mail
                </label>
                <input
                  type="email"
                  placeholder="Please input your e-mail address"
                  className="w-full mt-2 font-sans text-[11px] bg-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm mt-4 font-bold text-gray-700">
                    Password
                  </label>
                  <span className="text-xs mt-4 font-sans font-semibold text-red-500 cursor-pointer">
                    Forget your password?
                  </span>
                </div>

                <input
                  type="password"
                  placeholder="Please input the password"
                  className="w-full mt-2 bg-gray-200 font-sans text-[11px] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* BUTTON */}
              <button className="w-full h-8 mt-4 text-xs font-sans font-semibold bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 rounded-lg">
                Login
              </button>

            </form>

          </div>
        </div>
      </div>

    </div>
  );
}
