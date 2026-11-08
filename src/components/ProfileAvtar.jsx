
import { useState, useEffect } from "react";
import { CircleUserRound } from "lucide-react";

const ProfileAvatar = ({ profileurl, className = "" }) => {
  const [imageError, setImageError] = useState(false);

  // console.log("Profile URL:", profileurl);


  useEffect(() => {
    setImageError(false);
  }, [profileurl]);

  return (
    <div className={`flex justify-center items-center ${className}`}>
      {profileurl?.trim() && !imageError ? (
        <img
          src={profileurl}
          alt="Profile"
          onError={() => setImageError(true)}
          className="
            w-24
            h-24
            sm:w-32
            sm:h-32
            object-cover
            border-3
            border-white
            rounded-full
            shadow-lg
            flex
          "
        />
      ) : (
        <CircleUserRound
          strokeWidth={0.8}
          className="text-slate-400 size-40"
        />
      )}
    </div>
  );
};

export default ProfileAvatar;