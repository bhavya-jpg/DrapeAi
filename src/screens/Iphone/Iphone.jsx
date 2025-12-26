import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Link } from "react-router-dom";

// Unified positions using percentages to maintain the same relative layout on all screens
const decorativeImages = [
  {
    className: "top-[4%] left-[8%] w-[18%] max-w-[73px] aspect-[73/98]",
    alt: "Draped",
    src: "https://c.animaapp.com/mjn7b7gue6UtZm/img/draped-image3-1.png",
    delay: "0ms",
  },
  {
    className: "top-[78%] left-[70%] w-[20%] max-w-[80px] aspect-[80/109]",
    alt: "Gemini generated",
    src: "https://c.animaapp.com/mjn7b7gue6UtZm/img/gemini-generated-model-image-2025-10-26-t13-20-44-ytliavxsw9-185.png",
    delay: "100ms",
  },
  {
    className: "top-[4%] left-[71%] w-[17%] max-w-[69px] aspect-[69/94]",
    alt: "Gemini generated",
    src: "https://c.animaapp.com/mjn7b7gue6UtZm/img/gemini-generated-model-image-2025-10-26-t12-21-57-zt93zx8znr-331.png",
    delay: "200ms",
  },
  {
    className: "top-[77%] left-[13%] w-[17%] max-w-[69px] aspect-[69/95]",
    alt: "Gemini generated",
    src: "https://c.animaapp.com/mjn7b7gue6UtZm/img/gemini-generated-model-image-2025-10-26-t14-16-55-ieir2w70ky-943.png",
    delay: "300ms",
  },
  {
    className: "top-[84%] left-[37%] w-[22%] max-w-[88px] aspect-[88/113]",
    alt: "Virtual tryon",
    src: "https://c.animaapp.com/mjn7b7gue6UtZm/img/virtual-tryon-2025-09-17-01-05-43-1.png",
    delay: "400ms",
  },
  {
    className: "top-[8%] left-[40%] w-[19%] max-w-[74px] aspect-[74/99]",
    alt: "Draped image",
    src: "https://c.animaapp.com/mjn7b7gue6UtZm/img/draped-image-4.png",
    delay: "500ms",
  },
];

export const Iphone = () => {
  return (
    <main
      className="bg-[#f6f1e9] min-h-screen w-full flex items-center justify-center relative overflow-hidden p-4"
      data-model-id="100:3"
    >
      {/* Decorative Background Images - Absolute positioned relative to container, visible on all screens */}
      <div className="absolute inset-0 max-w-7xl mx-auto z-20 pointer-events-none">
         {decorativeImages.map((image, index) => (
          <img
            key={index}
            className={`absolute ${image.className} rounded-sm object-cover opacity-0 animate-fade-in`}
            style={{ "--animation-delay": image.delay }}
            alt={image.alt}
            src={image.src}
          />
        ))}
      </div>

      <Card
        className="w-full max-w-md md:max-w-2xl lg:max-w-4xl bg-[#ebe4db] rounded-[9px] shadow-xl border-0 opacity-0 animate-fade-in z-10 mx-auto"
        style={{ "--animation-delay": "200ms" }}
      >
        <CardContent className="flex flex-col items-center p-8 md:p-12 lg:p-16 text-center">
          
          <header className="flex items-center gap-2 mb-12">
            <img
              className="w-5 h-5"
              alt="Logo"
              src="https://c.animaapp.com/mjn7b7gue6UtZm/img/group-335.png"
            />
            <span className="font-medium text-[#858585] text-xl tracking-wider">
              DrapeAI
            </span>
          </header>

          <section
            className="flex flex-col items-center gap-2 opacity-0 animate-fade-up max-w-2xl"
            style={{ "--animation-delay": "400ms" }}
          >
            <h1 className="font-semibold text-black text-lg md:text-xl tracking-wide uppercase">
              Drape handles
            </h1>
            
            <div className="flex flex-wrap justify-center items-center gap-2 text-3xl md:text-5xl lg:text-6xl text-black">
              <span className="font-bold">the</span>
              <span className="font-bold italic">fashion shoot</span>
            </div>
            
            <h2 className="font-semibold text-black text-lg md:text-xl tracking-wide mt-2">
              so you don&apos;t have to
            </h2>
          </section>

          <p
            className="mt-8 font-medium text-[#868686] text-base md:text-lg max-w-lg opacity-0 animate-fade-up"
            style={{ "--animation-delay": "600ms" }}
          >
            Studio-Grade High Fashion Photoshoot Generated in just minutes.
          </p>

          <Link to="/signup">
            <Button
              className="mt-12 w-auto min-w-[160px] h-12 bg-[#22093b] hover:bg-[#22093b]/90 rounded-md px-8 opacity-0 animate-fade-up transition-colors"
              style={{ "--animation-delay": "800ms" }}
            >
              <span className="font-semibold text-[#fff8f8] text-base">
                Join the Waitlist
              </span>
            </Button>
          </Link>
        </CardContent>
      </Card>
    </main>
  );
};
