import React, { useState, useRef, useCallback } from 'react';
import { Camera, Scan, Check, X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../Card';

interface QRScannerProps {
  onScan: (result: string) => void;
  onClose: () => void;
  isOpen: boolean;
}

export const QRScanner: React.FC<QRScannerProps> = ({ 
  onScan, 
  onClose, 
  isOpen 
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<string>('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startScanning = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment' // Use back camera for mobile
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsScanning(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      // Fallback to manual input for demo
      handleManualInput();
    }
  }, []);

  const stopScanning = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  }, []);

  const handleManualInput = () => {
    const input = prompt('Enter QR Code manually (for demo purposes):');
    if (input) {
      handleScan(input);
    }
  };

  const handleScan = (scannedCode: string) => {
    setResult(scannedCode);
    onScan(scannedCode);
    stopScanning();
  };

  const handleClose = () => {
    stopScanning();
    onClose();
    setResult('');
  };

  // Simulate QR scanning for demo
  const simulateScan = () => {
    const demoUID = `TL-${Date.now().toString(36).toUpperCase()}-DEMO`;
    handleScan(demoUID);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="glass-card w-full max-w-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-3 text-theme900 dark:text-white">
              <Scan className="h-6 w-6 text-theme600" />
              QR Code Scanner
            </CardTitle>
            <button
              onClick={handleClose}
              className="p-2 text-theme600 hover:text-theme700 dark:text-theme400 dark:hover:text-theme300 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {!isScanning && !result && (
            <div className="text-center space-y-4">
              <Camera className="h-16 w-16 text-theme600 mx-auto opacity-50" />
              <p className="text-theme700 dark:text-theme300">
                Ready to scan QR codes
              </p>
              <div className="flex gap-3">
                <button
                  onClick={startScanning}
                  className="flex-1 glass-button px-4 py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <Camera className="h-4 w-4" />
                  Start Camera
                </button>
                <button
                  onClick={handleManualInput}
                  className="flex-1 glass-secondary-button px-4 py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <Scan className="h-4 w-4" />
                  Manual Input
                </button>
              </div>
              <button
                onClick={simulateScan}
                className="w-full px-4 py-2 text-sm text-theme600 dark:text-theme400 hover:text-theme700 dark:hover:text-theme300 transition-colors"
              >
                Demo Scan (for testing)
              </button>
            </div>
          )}

          {isScanning && !result && (
            <div className="space-y-4">
              <div className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-4 border-2 border-white rounded-lg border-dashed"></div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={stopScanning}
                  className="flex-1 glass-secondary-button px-4 py-2 rounded-lg"
                >
                  Stop Scanning
                </button>
                <button
                  onClick={handleManualInput}
                  className="flex-1 glass-secondary-button px-4 py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <Scan className="h-4 w-4" />
                  Manual
                </button>
              </div>
            </div>
          )}

          {result && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto">
                <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-theme900 dark:text-white mb-2">
                  QR Code Scanned Successfully!
                </h3>
                <p className="whitespace-break-spaces font-mono text-sm bg-theme50 dark:bg-theme950 px-3 py-2 rounded-lg">
                  {result}
                </p>
              </div>
              <button
                onClick={() => window.location.href = `/tool-profile/${result}`}
                className="w-full glass-button px-4 py-2 rounded-lg flex items-center justify-center gap-2"
              >
                <Check className="h-4 w-4" />
                View Tool Profile
              </button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
