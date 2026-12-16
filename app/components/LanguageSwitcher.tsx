import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useOnClickOutside } from "usehooks-ts";
import { availableLocales } from "~/utils/locales";
import type { LOCALE_CODE } from "../../types/contentful";
import GlobeAltIcon from "./icons/GlobeAltIcon";

export default function LanguageSwitcher({ lang: currentLang }: { lang: LOCALE_CODE }) {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback(() => {
    if (show) {
      setShow(false);
    }
  }, [show]);

  useEffect(() => {
    setShow(false);
  }, []);

  const handleButtonClick = () => {
    setShow(!show);
  };

  useOnClickOutside(ref as React.RefObject<HTMLElement>, handleClickOutside);
  const langsInMenu = availableLocales.filter((lang) => lang !== currentLang);
  return (
    <div className="mr-1 w-auto" ref={ref}>
      <div className="block cursor-pointer rounded-md p-4 no-underline hover:bg-white hover:text-vsp-500 lg:inline-block lg:rounded-md lg:px-2 lg:py-1">
        <button
          className="flex items-center justify-center uppercase"
          onClick={handleButtonClick}
          type="button"
        >
          <GlobeAltIcon classNames="h-6 w-6 mr-1" />
          {currentLang}
        </button>
      </div>
      {show && (
        <div className="absolute z-50 mt-4 flex flex-col items-center rounded-md bg-white lg:rounded-md">
          {langsInMenu.map((lang) => (
            <div key={lang} className="mx-3 my-4 hover:text-vsp-500">
              <Link
                to={`/${lang}`}
                className="block rounded-md p-4 uppercase no-underline hover:text-vsp-500 lg:rounded-md lg:px-2 lg:py-1"
              >
                {lang}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
