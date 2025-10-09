import React from "react";
// eslint-disable-next-line import/no-extraneous-dependencies
import { useTranslation } from "react-i18next";

const LandingHero = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-12 ">
      <div className="  md:pt-32 m:pb-[7rem] md:py-0 py-12 lg:flex md:pl-[6.8rem] pl-8 md:pr-24 relative  z-5  ">
        <div className="">
          <p className="large-header-text max-w-159">
            <span className="text-brand-primary">{`${t("Content ")}`}</span>
            {t("header-text")}
            <span className="text-brand-primary">{`${t(" community.")}`}</span>
          </p>
          <p className="max-w-159 small-header-text">{t("header-sub-text")}</p>
          {/* {t("Pre-school")} */}
        </div>
        <div className="lg:absolute top-24 right-0   ">
          <img className="" src="/table.png" alt="" />
          <img className="absolute bottom-8 -left-20 scale-90 " src="/graph.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default LandingHero;
