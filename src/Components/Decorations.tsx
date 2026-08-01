import CardBackDesign from "./CardBackDesign";
import CardFrontDesign from "./CardFrontDesign";

export default function Decorations() {
  return (
    <div className = "bg-[url('/bg-mobile.webp')] w-full aspect-[1.5625/1] bg-no-repeat bg-cover relative sm:max-h-100 xl:max-h-none xl:h-screen xl:bg-[url('/bg-desktop.webp')] xl:w-[33.54%] xl:max-w-120.75 xl:aspect-auto">
        <CardBackDesign/>
        <CardFrontDesign/>
    </div>
  )
}
