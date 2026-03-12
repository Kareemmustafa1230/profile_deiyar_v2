import React from "react";
import img from "../../assets/thumbnail_547ef761-2a12-425a-9953-afea15c47b55.png.2048x2048_q85.jpg";
import Title from "../title/Title";

const StepsBannerImage = ({ howhosting }) => {
  return (
    <div
      className="relative w-full bg-cover bg-center"
      style={{
        backgroundImage: `url('${img}')`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50" />

      {/* Content */}
      <div className="relative z-10 px-4 md:px-8 lg:px-16 py-6 md:py-10">
        <Title
          title="كيف تستضيف؟"
          className="text-white drop-shadow-lg"
          color="white"
        />

        {/* توزيع العناصر بـ CSS Grid عبر nth-child */}
        <div className="hosting-steps gap-4 md:gap-6 lg:gap-8 mt-6 md:mt-8 max-w-4xl mx-auto">
          {howhosting?.map((step, index) => (
            <div
              key={index}
              className="hosting-step-item text-white text-center p-4 md:p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {String(index + 1).padStart(2, "0")}
              </h2>
              <p className="text-xs md:text-sm lg:text-base mt-1 md:mt-2">
                {step.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StepsBannerImage;
