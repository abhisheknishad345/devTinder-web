
import { useEffect, useState } from "react";
import api from "../utils/axios";


const ServerWakeUp = ({ children }) => {
    const [status, setStatus] = useState("waking");
    const [attempt, setAttempt] = useState(0);
    
    let isServerReady = false;
    const MAX_ATTEMPTS = 5;

    const checkServer = async () => {
        if (isServerReady) {
        setStatus("ready");
        return;
    }
        try {
            setStatus("waking");

            await api.get("/health", {
                timeout: 60000,
            });

            isServerReady = true;
            setStatus("ready");
        } catch (error) {
            console.log("Server wake-up failed:", error);

            if (attempt < MAX_ATTEMPTS - 1) {
                setAttempt((prev) => prev + 1);
            } else {
                setStatus("failed");
            }
        }
    };

   useEffect(() => {
    console.log("ServerWakeUp mounted");
    checkServer();

    return () => {
        console.log("ServerWakeUp unmounted");
    };
}, [attempt]);

    if (status === "waking") {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
                <div className="loading loading-spinner loading-lg"></div>

                <h1 className="text-2xl font-bold mt-6">
                    DevTinder
                </h1>

                <p className="text-green-400 mt-2 font-medium">
                    Server is waking up...
                </p>

                <p className=" text-gray-400 mt-1 font-medium font-mono">
                    This may take a few seconds
                </p>
            </div>
        );
    }

    if (status === "failed") {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
                <h1 className="text-2xl font-bold">
                    DevTinder
                </h1>

                <p className="text-red-500 text-lg mt-4">
                    Unable to connect to the server
                </p>

                <button
                    onClick={() => {
                    window.location.reload();
                    setAttempt(0);
                    setStatus("waking");
                    }}
                    className="mt-5 border-2 border-white text-lg p-2 text-white bg-gray-800 rounded-2xl font-semibold cursor-pointer"
                >
                    Refresh
                </button>
            </div>
        );
    }

    return children;
};

export default ServerWakeUp;