import {CircleUserRound} from "lucide-react"
import ProfileAvatar from "./ProfileAvtar";


const ProfileCard = ({ newUser }) => {
  const {
    Fname,
    Lname,
    age,
    gender,
    profileurl,
    about,
    skills,
  } = newUser;

  return (
    <div
      className="
        w-full
        max-w-sm
        sm:max-w-md
        bg-base-200
        rounded-3xl
        shadow-xl
        my-4
        overflow-hidden
        border
        border-white/10
      "
    >
      <div className="flex justify-center pt-6 px-4">
        <ProfileAvatar profileurl={profileurl} />
      </div>

      <div className="card-body px-5 sm:px-6 pb-6">
        
        <h2
          className="
            text-2xl
            font-bold
            text-center
            wrap-break-words
            text-green-500
          "
        >
          {Fname ? `${Fname} ${Lname || ""}` : "User Name"}
        </h2>

        <p
          className="
            text-center
            text-gray-200
            mt-1 font-mono
            text-[16px]
          "
        >
          {age ? `${age} Year, ${gender || ""}` : "Age not available"}
        </p>

        <p
          className="
            text-center
            text-sm
            sm:text-base
            wrap-break-words
            mt-3
          "
        >
          {Array.isArray(skills)
            ? skills.join(", ")
            : "Skills not available"}
        </p>

        <p
          className="
            text-center
            text-sm
            sm:text-base
            wrap-break-words
            mt-3
            text-gray-300
          "
        >
          {about || "About not available"}
        </p>

      </div>
    </div>
  );
};

export default ProfileCard;