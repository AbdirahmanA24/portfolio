import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { scenes } from "@/content/scenes";
import { SceneVideo } from "./SceneVideo";
import { SiteHeader, type PrimaryRoute } from "./SiteHeader";
import styles from "./PageScene.module.css";

const sceneStyles = { "/": styles.home, "/about": styles.about, "/projects": styles.projects };

export function PageScene({ route, children }: { route: PrimaryRoute; children: ReactNode }) {
  const scene = scenes[route];

  return (
    <div className={`${styles.scene} ${sceneStyles[route]}`}>
      <div className={styles.backdrop} style={{ "--scene-focal": scene.focalPoint } as CSSProperties} aria-hidden="true">
        <Image src={scene.image} alt="" fill sizes="100vw" unoptimized={route === "/about"} preload className={styles.image} />
        {scene.video && <SceneVideo src={scene.video} focalPoint={scene.focalPoint} />}
        {route === "/" && <div className={styles.fog} />}
      </div>
      <div className={styles.foreground}>
        <SiteHeader current={route} />
        {scene.video && <div id="scene-motion-controls" className="flex justify-end px-5" />}
        <main id="main-content" tabIndex={-1}>{children}</main>
      </div>
    </div>
  );
}
