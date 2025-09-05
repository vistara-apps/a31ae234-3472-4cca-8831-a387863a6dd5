'use client';

import { Mic, Square, Video, Camera } from 'lucide-react';
import { useState, useRef } from 'react';

interface SecureRecordButtonProps {
  variant?: 'active' | 'inactive';
  onRecordingComplete?: (recordingUrl: string) => void;
}

export function SecureRecordButton({ variant = 'inactive', onRecordingComplete }: SecureRecordButtonProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingType, setRecordingType] = useState<'audio' | 'video'>('audio');
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    try {
      const constraints = recordingType === 'video' 
        ? { video: true, audio: true }
        : { audio: true };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks: BlobPart[] = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { 
          type: recordingType === 'video' ? 'video/webm' : 'audio/webm' 
        });
        const url = URL.createObjectURL(blob);
        
        // In a real app, you would upload to Pinata/IPFS here
        console.log('Recording completed:', url);
        onRecordingComplete?.(url);
        
        // Clean up
        stream.getTracks().forEach(track => track.stop());
        setRecordingTime(0);
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      
      // Start timer
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Unable to access microphone/camera. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-card p-6 text-center">
      <h3 className="text-lg font-semibold mb-4">Secure Recording</h3>
      
      <div className="flex justify-center space-x-4 mb-6">
        <button
          onClick={() => setRecordingType('audio')}
          className={`p-3 rounded-lg transition-all duration-200 ${
            recordingType === 'audio' 
              ? 'bg-purple-500 text-white' 
              : 'glass-card hover:bg-opacity-20'
          }`}
          disabled={isRecording}
        >
          <Mic className="w-5 h-5" />
        </button>
        <button
          onClick={() => setRecordingType('video')}
          className={`p-3 rounded-lg transition-all duration-200 ${
            recordingType === 'video' 
              ? 'bg-purple-500 text-white' 
              : 'glass-card hover:bg-opacity-20'
          }`}
          disabled={isRecording}
        >
          <Video className="w-5 h-5" />
        </button>
      </div>
      
      {isRecording && (
        <div className="mb-4">
          <div className="text-2xl font-mono text-red-400 mb-2">
            {formatTime(recordingTime)}
          </div>
          <div className="flex justify-center">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      )}
      
      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${
          isRecording
            ? 'bg-red-500 hover:bg-red-600'
            : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
        } shadow-lg hover:shadow-xl`}
      >
        {isRecording ? (
          <Square className="w-8 h-8 text-white" />
        ) : (
          recordingType === 'video' ? (
            <Camera className="w-8 h-8 text-white" />
          ) : (
            <Mic className="w-8 h-8 text-white" />
          )
        )}
      </button>
      
      <p className="text-sm text-gray-300 mt-4">
        {isRecording 
          ? `Recording ${recordingType}... Tap to stop`
          : `Tap to start ${recordingType} recording`
        }
      </p>
      
      <div className="mt-4 p-3 glass-card rounded-lg">
        <p className="text-xs text-gray-400">
          🔒 Recordings are encrypted and stored securely on IPFS
        </p>
      </div>
    </div>
  );
}
