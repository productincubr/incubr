import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full">
      <div className="bg-[#F19D38] w-full flex flex-col lg:flex-row justify-between items-center px-6 sm:px-12 lg:px-24 py-12">
        {/* Left Text */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left mb-8 lg:mb-0">
          <p className="recoleta-bold font-bold text-[38px] sm:text-[48px] lg:text-[75px] leading-tight lg:leading-[1.1] w-full lg:w-[60%]">
            Let’s Connect
          </p>
        </div>

        {/* Right Content */}
        <div className="flex flex-col gap-3 items-center justify-center text-center lg:items-start lg:text-left w-full lg:w-[50%]">
          <p className="font-semibold text-base sm:text-md">
            We are eager to learn, help, <br /> collaborate leveraging tech and creativity. <br /> Let’s connect to create impact.
          </p>
          <Link
            to="/contact"
            className="bg-white rounded-3xl mt-6 px-8 sm:px-10 py-2 hover:shadow-2xl cursor-pointer"
          >
            Contact Us
          </Link>
        </div>
      </div>

      {/* Bottom Info & Associated Sites Bar */}
      <div
        className="w-full bg-[#11192a] text-[#d6dce8] border-t border-white/15 px-6 sm:px-12 lg:px-24 py-12"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start gap-10">
          <div>
            <p className="recoleta-bold text-2xl text-white">Incubr</p>
            <p className="mt-2 max-w-xs text-sm text-[#9aa5b8]">
              Building impactful digital products, ventures, and brands from idea to scale.
            </p>
            <p className="mt-4 text-xs text-[#7c879b]">
              &copy; {new Date().getFullYear()} Incubr. All rights reserved.
            </p>
          </div>

          <div className="space-y-7">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-white">
                GET IN TOUCH
              </p>
              <ul className="mt-3 space-y-2 text-[14.5px] text-[#aeb8c9]">
                <li>
                  <a
                    href="mailto:products@incubr.com"
                    className="hover:text-white transition-colors"
                  >
                    products@incubr.com
                  </a>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Book a call
                  </Link>
                </li>
                <li>India &middot; UAE</li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-white">
                ASSOCIATED SITES
              </p>
              <ul className="mt-3 space-y-2 text-[14.5px] text-[#aeb8c9]">
                <li>
                  <a
                    href="/build"
                    className="hover:text-white transition-colors"
                  >
                    incubr.com/build
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
