import React from "react";
import { Composition, registerRoot } from "remotion";
import { TeclabCarreras, TeclabCarrerasSocial } from "./video.jsx";
import "./styles.css";

const Root = () => (
  <>
    <Composition
      id="TeclabCarreras"
      component={TeclabCarreras}
      durationInFrames={1100}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="TeclabCarrerasSocial"
      component={TeclabCarrerasSocial}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);

registerRoot(Root);
