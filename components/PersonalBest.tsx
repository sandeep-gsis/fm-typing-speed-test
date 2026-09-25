import iconPersonalBest from "@/public/images/icon-personal-best.svg";
import Image from "next/image";

const PersonalBest = () => {
  return (
    <div className="flex gap-3 items-center text-xl">
      <div className="relative h-6 w-6">
        <Image
          src={iconPersonalBest}
          fill
          alt="Trophy Icon"
          priority
          className="object-contain"
        />
      </div>
      <span className="text-neutral-400">Personal Best:</span> 92 WPM
    </div>
  );
};

export default PersonalBest;
