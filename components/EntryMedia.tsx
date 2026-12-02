import { FC } from "react";

import LoopVideo from "@/components/LoopVideo";
import { useLanguage } from "@/contexts/language-context";
import { Media } from "@/data/content";

/** The small linked image or loop that sits beside an entry's text. */
const EntryMedia: FC<{ media: Media }> = ({ media }) => {
  const { lang } = useLanguage();

  return (
    <a href={media.href} className="media">
      {media.video ? (
        <LoopVideo
          src={media.video}
          poster={media.image}
          width={media.width}
          height={media.height}
        />
      ) : (
        <img
          src={media.image}
          alt=""
          width={media.width}
          height={media.height}
          loading="lazy"
          decoding="async"
        />
      )}
      <span>{media.label[lang]}</span>
    </a>
  );
};

export default EntryMedia;
