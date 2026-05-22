const images = [
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779191508/mp__xgyl4u.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779245656/ts_vm8fv8.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779246177/reactjs_online-video-cutter.com_ixy15o.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779246541/html5_dmotyt.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779270172/v%C3%B9ng_%C4%91%E1%BA%A5t_linh_h%E1%BB%93n_online-video-cutter.com_p6kazq.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779363070/nodejsv2_r1bfy9.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779363723/mongov2_lry0pm.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779444187/tailwind_css_oh0som.mp4",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779191508/mp__xgyl4u.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779245656/ts_vm8fv8.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779246177/reactjs_online-video-cutter.com_ixy15o.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779246541/html5_dmotyt.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779270172/v%C3%B9ng_%C4%91%E1%BA%A5t_linh_h%E1%BB%93n_online-video-cutter.com_p6kazq.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779363070/nodejsv2_r1bfy9.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779363723/mongov2_lry0pm.mp4",
  "https://res.cloudinary.com/dbx1xoswm/video/upload/v1779444187/tailwind_css_oh0som.mp4",
];

const row1Items = images.slice(0, 11);
const row2Items = images.slice(11);

// Duplicate items 3 times to ensure smooth infinite scrolling even on ultra-wide screens
const row1 = [...row1Items, ...row1Items, ...row1Items];
const row2 = [...row2Items, ...row2Items, ...row2Items];

const mediaClass =
  "w-[180px] sm:w-[340px] md:w-[420px] h-[120px] sm:h-[220px] md:h-[270px] rounded-2xl object-cover shrink-0";

function MediaItem({ src, index, prefix }) {
  const isVideo =
    src.endsWith(".mp4") || src.endsWith(".webm") || src.includes("/video/");
  if (isVideo) {
    return (
      <video
        key={`${prefix}-${index}`}
        src={src}
        className={mediaClass}
        autoPlay
        muted
        loop
        playsInline
      />
    );
  }
  return (
    <img
      key={`${prefix}-${index}`}
      src={src}
      alt={`Marquee item ${index}`}
      loading="lazy"
      className={mediaClass}
    />
  );
}

export function MarqueeSection() {
  return (
    <section className="pt-24 sm:pt-32 md:pt-40 pb-10 bg-[#0C0C0C] overflow-hidden flex flex-col gap-3 relative">
      <style>{`
        /* 
          Row 1 has 11 items. Each item is 420px + 12px gap = 432px wide. 
          Total width for 11 items = 4752px.
        */
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-4752px); }
        }
        
        /* 
          Row 2 has 10 items. Each item is 420px + 12px gap = 432px wide. 
          Total width for 10 items = 4320px.
        */
        @keyframes marquee-right {
          0% { transform: translateX(-4320px); }
          100% { transform: translateX(0); }
        }

        .animate-marquee-left {
          animation: marquee-left 100s linear infinite;
        }

        .animate-marquee-right {
          animation: marquee-right 100s linear infinite;
        }

        .marquee-container:hover .animate-marquee-left,
        .marquee-container:hover .animate-marquee-right {
          animation-play-state: paused;
        }
      `}</style>

      <div className="marquee-container flex gap-3 w-max">
        <div className="flex gap-3 w-max animate-marquee-left">
          {row1.map((src, i) => (
            <MediaItem key={`r1-${i}`} src={src} index={i} prefix="r1" />
          ))}
        </div>
      </div>

      <div className="marquee-container flex gap-3 w-max">
        <div className="flex gap-3 w-max animate-marquee-right">
          {row2.map((src, i) => (
            <MediaItem key={`r2-${i}`} src={src} index={i} prefix="r2" />
          ))}
        </div>
      </div>
    </section>
  );
}
