import { FadeIn } from "./ui/FadeIn";

export function FooterSection() {
  return (
    <footer
      id="contact"
      className="bg-[#0f0c11] text-[#D7E2EA] pt-20 pb-10 px-5 sm:px-8 md:px-10 border-t border-[rgba(255,255,255,0.03)] z-20 relative"
      style={{ padding: "2rem 3rem", marginTop: "3.4rem" }}
    >
      <div className="max-[100%] mx-auto flex flex-col">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-16 md:gap-8">
          {/* Left Side - Info */}
          <FadeIn
            delay={0}
            y={30}
            className="w-full md:w-5/12 flex flex-col gap-10"
          >
            {/* Logo area */}
            <div className="flex flex-row gap-2 items-center">
              <img src="./logo-2.png" alt="" className="w-[100px] h-[70px]" />
              <span className="text-[25px] font-bold"> Pham Thanh Hieu</span>
            </div>

            {/* Contact Details */}
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
              <div className="flex flex-col gap-2 ">
                <span className="font-bold text-white text-[16px]">Email</span>
                <a
                  href="mailto:thanhhieu151204@gmail.com"
                  className="text-white/60 text-sm font-light hover:text-white hover:underline"
                >
                  thanhhieu151204@gmail.com
                </a>
              </div>
              <div className="flex flex-col gap-2 ">
                <span className="font-bold text-white text-base">Địa chỉ</span>
                <span className="text-white/60 text-sm font-light max-w-[250px]">
                  Da Nang, Viet Nam
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Right Side - Contact Form */}
          <FadeIn
            delay={0.2}
            y={30}
            className="w-full md:w-7/12 flex flex-col gap-6"
          >
            <h3 className="text-2xl sm:text-3xl font-medium text-white mb-2">
              Contact
            </h3>

            <form
              className="flex flex-col gap-4"
              action="https://formsubmit.co/thanhhieu151204@gmail.com"
              method="POST"
              target="_blank"
            >
              <input type="hidden" name="_captcha" value="false" />
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Name"
                  className="w-full bg-[#1b171c] border border-transparent focus:border-[#DE2A53] outline-none text-white px-5 py-3 rounded-lg placeholder:text-white/30 transition-colors"
                  style={{
                    padding: ".5rem 1rem",
                  }}
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email"
                  className="w-full bg-[#1b171c] border border-transparent focus:border-[#DE2A53] outline-none text-white px-5 py-3 rounded-lg placeholder:text-white/30 transition-colors"
                  style={{
                    padding: ".5rem 1rem",
                  }}
                />
              </div>
              <textarea
                name="message"
                required
                placeholder="Message"
                rows="4"
                className="w-full bg-[#1b171c] border border-transparent focus:border-[#DE2A53] outline-none text-white px-5 py-4 rounded-lg placeholder:text-white/30 transition-colors resize-none"
                style={{
                  padding: ".5rem 1rem",
                }}
              ></textarea>

              <div className="mt-2">
                <button
                  type="submit"
                  className="bg-[#DE2A53] text-white font-medium px-8 py-3.5 rounded-xl hover:bg-[#c42347] transition-colors"
                  style={{
                    padding: ".3rem 1rem",
                  }}
                >
                  Send
                </button>
              </div>
            </form>
          </FadeIn>
        </div>

        {/* Divider */}
        <div
          className="w-full h-[1px] bg-white/10 my-12"
          style={{
            marginTop: "2rem",
          }}
        ></div>

        {/* Bottom Bar */}
        <FadeIn
          delay={0.5}
          y={20}
          className="flex flex-col-reverse sm:flex-row justify-between items-center gap-6 pt-6"
        >
          <div
            className="flex items-center gap-4"
            style={{
              marginTop: "1rem",
            }}
          >
            <a
              href="https://www.facebook.com/c0bra.0f"
              target="_blank"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#0866FF] hover:border-[#0866FF] text-white/70 hover:text-white transition-all cursor-pointer "
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/th__hieu/"
              target="_blank"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#CC3974] hover:border-[#CC3974] text-white/70 hover:text-white transition-all"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="https://github.com/C0braaaa"
              target="_blank"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#333333] hover:border-[#333333] text-white/70 hover:text-white transition-all"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@joyfulkidsworldcb"
              target="_blank"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#DE2A53] hover:border-[#DE2A53] text-white/70 hover:text-white transition-all"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a>
          </div>

          <p className="text-white/30 text-xs sm:text-sm font-light">
            © {new Date().getFullYear()} Pham Thanh Hieu - All rights reserved
          </p>
        </FadeIn>
      </div>
    </footer>
  );
}
