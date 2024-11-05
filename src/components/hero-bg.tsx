"use client";
import { useEffect, useMemo, useState } from "react";

import Particles, { initParticlesEngine } from "@tsparticles/react";
import { type ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

import { useTheme } from "next-themes";

export default function HeroBg() {
  const [init, setInit] = useState(false);
  const { theme } = useTheme();
  const [color, setColor] = useState("#000000");

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      setColor("#ffffff");
    } else {
      setColor("#000000");
    }
  }, [theme]);

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },
      particles: {
        number: {
          value: 30,
          density: {
            enable: true,
            value_area: 800,
          },
        },
        color: {
          value: color,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: 4,
        },
        move: {
          enable: true,
        },
        links: {
          enable: true,
          color: color,
          distance: 600,
        },
      },
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: ["repulse"],
          },
        },
        modes: {
          repulse: {
            distance: 300,
          },
        },
      },
    }),
    [color] // Include color in the dependency array
  );

  if (init) {
    return <Particles id="tsparticles" options={options} className="h-full w-full"/>;
  }

  return <></>;
}
