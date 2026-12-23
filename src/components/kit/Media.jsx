import { useEffect } from "react";
import { motion } from "motion/react";
import { getSrcSet, isVideoSrc, resolveMediaSrc } from "../../lib/mediaSrc";
import { scheduleEarlyImages } from "../../lib/earlyImages";
import "../../lib/videoPlayback";

// Image-only attributes that must not be passed to <video>.
const IMAGE_ONLY_PROPS = [
  "alt",
  "onLoad",
  "srcSet",
  "sizes",
  "loading",
  "decoding",
  "fetchPriority",
];

const toVideoProps = (props) => {
  const rest = { ...props };
  for (const key of IMAGE_ONLY_PROPS) delete rest[key];
  return {
    ...rest,
    "aria-label": props.alt || undefined,
    onLoadedData: props.onLoad,
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
  };
};

const toImageProps = (props) => {
  if (props.srcSet) return props;
  const srcSet = getSrcSet(props.src);
  return srcSet ? { ...props, srcSet, sizes: props.sizes ?? "100vw" } : props;
};

/** <img> or muted looping <video>, chosen from the file extension. */
export function Media(props) {
  useEffect(scheduleEarlyImages, []);
  const p = { ...props, src: resolveMediaSrc(props.src) };
  return isVideoSrc(p.src) ? (
    <video data-webild-media="" {...toVideoProps(p)} />
  ) : (
    <img data-webild-media="" {...toImageProps(p)} />
  );
}

/** Same as <Media> but animatable with motion props (style motion values etc.). */
export function MotionMedia(props) {
  useEffect(scheduleEarlyImages, []);
  const p = { ...props, src: resolveMediaSrc(props.src) };
  return isVideoSrc(p.src) ? (
    <motion.video data-webild-media="" {...toVideoProps(p)} />
  ) : (
    <motion.img data-webild-media="" {...toImageProps(p)} />
  );
}
