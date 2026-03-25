import React, { useRef, useState } from "react";

const VideoCall: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);

  // 🎥 Start Call
  const startCall = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }

      setStream(mediaStream);
    } catch (error) {
      alert("Camera permission denied");
    }
  };

  // ❌ End Call
  const endCall = () => {
    stream?.getTracks().forEach((track) => track.stop());
    setStream(null);
  };

  // 📷 Toggle Camera
  const toggleCamera = () => {
    stream?.getVideoTracks().forEach((track) => {
      track.enabled = !track.enabled;
      setIsCameraOn(track.enabled);
    });
  };

  // 🎤 Toggle Mic
  const toggleMic = () => {
    stream?.getAudioTracks().forEach((track) => {
      track.enabled = !track.enabled;
      setIsMicOn(track.enabled);
    });
  };

  // 🖥 Screen Share (Optional)
  const shareScreen = async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = screenStream;
      }
    } catch (error) {
      alert("Screen share failed");
    }
  };

  return (
    <div className="p-6 bg-slate-900 text-white rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">Video Call</h2>

      {/* Video Preview */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-96 bg-black rounded-lg mb-4"
      />

      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={startCall}
          className="bg-green-600 px-4 py-2 rounded"
        >
          Start Call
        </button>

        <button
          onClick={endCall}
          className="bg-red-600 px-4 py-2 rounded"
        >
          End Call
        </button>

        <button
          onClick={toggleCamera}
          className="bg-blue-600 px-4 py-2 rounded"
        >
          {isCameraOn ? "Turn Camera Off" : "Turn Camera On"}
        </button>

        <button
          onClick={toggleMic}
          className="bg-yellow-600 px-4 py-2 rounded"
        >
          {isMicOn ? "Mute Mic" : "Unmute Mic"}
        </button>

        <button
          onClick={shareScreen}
          className="bg-purple-600 px-4 py-2 rounded"
        >
          Share Screen
        </button>
      </div>
    </div>
  );
};

export default VideoCall;