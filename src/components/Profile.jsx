
import { useState } from "react";
import ProfileCard from "./ProfileCard";
import { useDispatch, useSelector } from "react-redux";
import api from "../utils/axios";
import { addUser } from "../utils/userSlice";
import { ToastContainer, toast } from "react-toastify";
import {SquarePen} from "lucide-react"

const Profile = ({ newUser }) => {
  const [Fname, setFname] = useState(newUser.Fname);
  const [Lname, setLname] = useState(newUser.Lname);
  const [gender, setGender] = useState(newUser.gender);
  const [profileurl, setProfileurl] = useState(newUser.profileurl);
  const [age, setAge] = useState(newUser.age);
  const [skills, setSkills] = useState(newUser.skills);
  const [about, setAbout] = useState(newUser.about);

  const [error, setError] = useState("");

  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();

  const saveProfile = async () => {
    try {
      setError("");

      const res = await api.put(
        "/profile/update",
        { Fname, Lname, gender, profileurl, age, skills, about },
        { withCredentials: true }
      );

      dispatch(addUser(res?.data?.data));

      toast.success(
        <p className="text-black">{res?.data?.message}</p>
      );


    } catch (err) {
      const errorMessage =
        err.response?.data ||
        "Something went wrong. Please try again.";

      setError(errorMessage);
      toast.warning(<p className="text-black"> {errorMessage} </p> );
    }
  };

  if (!newUser)
    return (
      <h2 className="p-2 m-2 text-2xl font-bold text-center text-red-400">
        Please login ⚠️
      </h2>
    );

  return (
    <>
      <div
        className="
          w-full
          min-h-screen
          flex
          flex-col
          xl:flex-row
          justify-center
          items-center
          xl:items-start
          gap-8
          px-4
          py-6
          mb-20
        "
      >
        <div
          className="
            w-full
            max-w-md
          "
        >
          <fieldset
            className="
              fieldset
              bg-base-300
              border-base-300
              rounded-2xl
              border
              p-5
              shadow-lg
              w-full
            "
          >
            <h2 className="text-2xl font-bold text-center mb-4">
              <SquarePen size={25}/>
              Update your profile
            </h2>

            <label className="label text-gray-300 text-[15px]">First Name:</label>

            <input
              type="text"
              className="input input-bordered w-full text-[14px]"
              name="Fname"
              placeholder="First Name"
              value={Fname}
              onChange={(e) => setFname(e.target.value)}
              required
            />

            <label className="label mt-2 text-gray-300  text-[15px]">Last Name:</label>

            <input
              type="text"
              className="input input-bordered w-full text-[14px]"
              placeholder="Last Name"
              name="Lname"
              value={Lname}
              onChange={(e) => setLname(e.target.value)}
              required
            />

            <label className="label mt-2 text-green-500 text-[15px]">Gender: Can be 'Male' | 'Female' | 'Other'</label>
            

            <input
              type="text"
              name="gender"
              value={gender}
              placeholder="Gender"
              className="input input-bordered w-full text-[14px]"
              onChange={(e) => setGender(e.target.value)}
            />

            <label className="label mt-2 text-gray-300  text-[15px]">Age:</label>

            <input
              type="number"
              className="input input-bordered w-full text-[14px]"
              placeholder="Age"
              name="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />

            <label className="label mt-2 text-gray-300 text-[15px]">Profile URL:</label>

            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Profile URL"
              name="profileurl"
              value={profileurl}
              onChange={(e) => setProfileurl(e.target.value)}
              required
            />

            <label className="label mt-2 text-gray-300 text-[15px]">Skills: Write skills separate by comma</label>

            <textarea
              name="skills"
              className="textarea textarea-bordered w-full"
              placeholder="Skills"
              value={skills}
              onChange={(e) =>
                setSkills(e.target.value.split(","))
              }
            ></textarea>

            <label className="label mt-2 text-gray-300 text-[15px]">About:</label>

            <textarea
              name="about"
              className="textarea textarea-bordered w-full"
              placeholder="About you"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            ></textarea>

            <p className="text-red-500 text-sm mt-2">
              {error}
            </p>

            <button
              className="
                btn
                bg-green-500
                text-black
                text-lg
                font-semibold
                w-full
                sm:w-1/2
                mx-auto
                mt-5
              "
              onClick={saveProfile}
            >
              Update Profile
            </button>
          </fieldset>
        </div>

        <div
          className="
            w-full
            flex
            justify-center
            xl:w-auto
          "
        >
          <ProfileCard
            newUser={{
              Fname,
              Lname,
              gender,
              profileurl,
              age,
              skills,
              about,
            }}
          />
        </div>
      </div>
      <ToastContainer
      autoClose={1500}/>
    </>
  );
};

export default Profile;

