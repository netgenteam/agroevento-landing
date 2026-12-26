'use client';
import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import heroPoster from "@/public/hero-poster.jpg";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Garantizar mute a nivel DOM (workaround para Safari/iOS y React hydration)
    video.muted = true;
    video.defaultMuted = true;

    const tryPlay = () => {
      if (video.paused) {
        video.play().catch(() => {
          // Algunos navegadores en ahorro de energía bloquean autoplay hasta interacción
        });
      }
    };

    const handlePlaying = () => setIsVideoReady(true);
    const handleVisibility = () => {
      if (document.visibilityState === "visible") tryPlay();
    };
    const handleFirstInteraction = () => {
      tryPlay();
    };

    video.addEventListener("canplay", tryPlay);
    video.addEventListener("playing", handlePlaying);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("touchstart", handleFirstInteraction, { once: true, passive: true });
    window.addEventListener("pointerdown", handleFirstInteraction, { once: true, passive: true });

    // Si ya tiene frames cargados antes de montar el listener
    if (video.readyState >= 3) {
      setIsVideoReady(true);
    }
    tryPlay();

    return () => {
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("playing", handlePlaying);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("pointerdown", handleFirstInteraction);
    };
  }, []);

  return (
    <section id="inicio" className="relative w-full h-screen min-h-160 overflow-hidden bg-[#1a1d14]">
      {/* Poster prioritario con blur inline para eliminar cualquier destello negro incluso en hard reload */}
      <Image
        src={heroPoster}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        aria-hidden="true"
        className="object-cover z-0"
      />

      {/* Fondo de Video (WebM liviano con fallback MP4 + faststart) */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-500 ${
          isVideoReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src="/hero-video.webm" type="video/webm" />
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Overlay Oscuro Fijo */}
      <div
        className="absolute inset-0 bg-black z-10"
        style={{ opacity: 0.7 }}
      />

      {/* Capa de Texto Fija en el Centro */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6 pt-16">
        <div className="flex flex-col items-center text-center">
          <span className="text-gray-300 font-sans text-[10px] lg:text-xl tracking-[0.3em] uppercase mb-4 block">
            &ldquo;Seguid el ejemplo que Guayana dio&rdquo;
          </span>
         <h1 className="font-lexend font-extrabold text-4xl lg:text-6xl xl:text-8xl uppercase tracking-tight leading-none">
            <span className="text-white">EXPO AGRO NEGOCIOS </span>
            <br />
            <span className="text-white block mt-2">LÁCTEOS 2027</span>
          </h1>

          {/* Subtítulo y Botones */}
          <div className="mt-6 lg:mt-8 flex flex-col items-center max-w-2xl">
            <p className="font-sans text-gray-300 text-base lg:text-xl leading-relaxed">
              Un hito fundacional para articular al sector, impulsar la Indicación Geográfica Protegida del Queso Guayanés y proyectar a Venezuela como la cuenca lechera de Latinoamérica, para la agroexportación.</p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8 lg:mt-10 w-full sm:w-auto px-4 sm:px-0">
              <a
                href="#contacto"
                className="flex items-center justify-center gap-3 bg-[#731034] text-white rounded-xl px-6 py-3 lg:px-10 lg:py-4 font-bold text-base lg:text-lg hover:bg-[#5a0c28] transition-all transform hover:scale-105 shadow-lg shadow-[#731034]/30"
              >
                <Icon icon="mdi:account-tie" height="24" />
                Contactar Asesor
              </a>
              <a
                href="https://wa.me/584148469666?text=Hola,%20quisiera%20obtener%20informaci%C3%B3n%20sobre%20la%20Expo%202027."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 border-2 border-white text-white rounded-xl px-6 py-3 lg:px-8 lg:py-4 font-bold text-base lg:text-lg hover:bg-white hover:text-aprolac-dark transition-all transform hover:scale-105"
              >
                <Icon icon="mdi:whatsapp" height="24" />
                WhatsApp Oficial
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;