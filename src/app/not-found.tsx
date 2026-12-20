import NyanCat from "@/components/nyan-cat";
import { cn } from "@/lib/utils";
import Spline from "@splinetool/react-spline";
import { publicAsset } from "@/lib/public-asset";
import { Application } from "@splinetool/runtime";
import React, { Suspense } from "react";

const NotFoundPage = () => {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Spline scene={publicAsset("/assets/404.spline")} style={{ height: "100vh" }} />
      </Suspense>
    </>
  );
};

export default NotFoundPage;
