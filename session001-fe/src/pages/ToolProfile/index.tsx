import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import QRCode from 'qrcode';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/shared/Card';
import { Button } from '../../components/shared/Button';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  QrCode, 
  History,
  Edit3,
  Trash2,
  Eye,
  Package,
  Settings,
  AlertCircle,
  Printer
} from 'lucide-react';

interface ToolProfile {
  uid: string;
  name: string;
  category: string;
  description: string;
  location: string;
  manufacturer: string;
  model: string;
  status: 'available' | 'in-use' | 'maintenance' | 'retired';
  createdAt: Date;
  lastMoved: Date;
  qrCodeUrl: string;
  movementHistory: ToolMovement[];
}

interface ToolMovement {
  id: string;
  from: string;
  to: string;
  timestamp: Date;
  user: string;
  reason: string;
}

export default function ToolProfile() {
  const { uid } = useParams<{ uid: string }>();
  const [tool, setTool] = useState<ToolProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  useEffect(() => {
    if (uid) {
      fetchToolProfile(uid);
      generateQRCodeFromUID(uid);
    }
  }, [uid]);

  const fetchToolProfile = (toolUID: string) => {
    // In a real app, this would fetch from API
    // For demo purposes, creating mock data
    setLoading(true);
    
    setTimeout(() => {
      const mockTool: ToolProfile = {
        uid: toolUID,
        name: "High-Speed Drill Pro",
        category: "power-tools",
        description: "Professional-grade cordless drill with lithium battery",
        location: "Warehouse A-Section 3",
        manufacturer: "ToolMaster Industries",
        model: "TM-DRILL-PRO-2024",
        status: "available",
        createdAt: new Date('2024-01-15'),
        lastMoved: new Date('2024-01-20'),
        qrCodeUrl: "",
        movementHistory: [
          {
            id: "1",
            from: "Receiving Dock",
            to: "Warehouse A-Section 3",
            timestamp: new Date('2024-01-15'),
            user: "John Smith",
            reason: "Initial placement"
          },
          {
            id: "2",
            from: "Warehouse A-Section 3",
            to: "Work Station 5",
            timestamp: new Date('2024-01-20'),
            user: "Sarah Johnson",
            reason: "Maintenance check"
          }
        ]
      };
      
      setTool(mockTool);
      setLoading(false);
    }, 1000);
  };

  const generateQRCodeFromUID = async (uid: string) => {
    try {
      const url = await QRCode.toDataURL(uid, {
        width: 200,
        margin: 2,
        color: {
          dark: '#1f2937',
          light: '#ffffff'
        }
      });
      setQrCodeUrl(url);
    } catch (error) {
      console.error('Error generating QR Code from UID:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'in-use':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'retired':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <Package className="h-4 w-4" />;
      case 'in-use':
        return <Eye className="h-4 w-4" />;
      case 'maintenance':
        return <AlertCircle className="h-4 w-4" />;
      case 'retired':
        return <Trash2 className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-theme50 via-theme100 to-white dark:from-theme950 dark:via-theme900 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-theme600 mx-auto mb-4"></div>
          <p className="text-theme700 dark:text-theme300">Loading tool profile...</p>
        </div>
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-theme50 via-theme100 to-white dark:from-theme950 dark:via-theme900 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-poppinsSemiBold text-theme900 dark:text-white mb-2">
            Tool Not Found
          </h2>
          <p className="text-theme700 dark:text-theme300 mb-4">
            The tool with UID "{uid}" could not be found.
          </p>
          <Button
            name="Go Back"
            onClick={() => window.history.back()}
            icon={<ArrowLeft className="h-4 w-4" />}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-theme50 via-theme100 to-white dark:from-theme950 dark:via-theme900 dark:to-gray-900">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            name="Back"
            onClick={() => window.history.back()}
            icon={<ArrowLeft className="h-4 w-4" />}
            variant="secondary"
            className="mb-4"
          />
          <h1 className="text-4xl font-poppinsSemiBold text-theme900 dark:text-theme200 mb-2">
            Tool Profile
          </h1>
          <p className="text-theme700 dark:text-theme300 text-lg">
            Details and history for tool: {tool.uid}
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Tool Information */}
          <div className="xl:col-span-2 space-y-6">
            {/* Basic Info Card */}
            <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-theme200 dark:border-theme700 shadow-2xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl font-poppinsSemiBold text-theme900 dark:text-white">
                    {tool.name}
                  </CardTitle>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${getStatusColor(tool.status)}`}>
                    {getStatusIcon(tool.status)}
                    {tool.status.replace('-', ' ')}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-theme600 dark:text-theme400 mb-1">
                        Unique ID
                      </label>
                      <p className="font-mono text-theme900 dark:text-white bg-theme50 dark:bg-theme950 px-3 py-2 rounded-lg">
                        {tool.uid}
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-theme600 dark:text-theme400 mb-1">
                        Category
                      </label>
                      <p className="text-theme900 dark:text-white">
                        {tool.category.replace('-', ' ')}
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-theme600 dark:text-theme400 mb-1">
                        Model
                      </label>
                      <p className="text-theme900 dark:text-white">
                        {tool.model}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-theme600 dark:text-theme400 mb-1">
                        Manufacturer
                      </label>
                      <p className="text-theme900 dark:text-white">
                        {tool.manufacturer}
                      </p>
                    </div>
                    
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-theme600 dark:text-theme400 mb-1">
                        <MapPin className="h-4 w-4" />
                        Current Location
                      </label>
                      <p className="text-theme900 dark:text-white">
                        {tool.location}
                      </p>
                    </div>
                  </div>
                </div>
                
                {tool.description && (
                  <div className="mt-6 pt-6 border-t border-theme200 dark:border-theme700">
                    <label className="block text-sm font-medium text-theme600 dark:text-theme400 mb-2">
                      Description
                    </label>
                    <p className="text-theme700 dark:text-theme300">
                      {tool.description}
                    </p>
                  </div>
                )}
                
                <div className="flex gap-3 mt-6">
                  <Button
                    name="Edit Tool"
                    icon={<Edit3 className="h-4 w-4" />}
                    variant="secondary"
                    className="flex-1"
                  />
                  <Button
                    name="Update Status"
                    icon={<Settings className="h-4 w-4" />}
                    className="flex-1"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Movement History */}
            <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-theme200 dark:border-theme700 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl font-poppinsSemiBold text-theme900 dark:text-white flex items-center gap-3">
                  <History className="h-5 w-5 text-theme600" />
                  Movement History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tool.movementHistory.map((movement, index) => (
                    <div
                      key={movement.id}
                      className="flex items-start gap-4 p-4 bg-white/30 dark:bg-gray-900/30 rounded-lg border border-theme200 dark:border-theme700"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-theme100 dark:bg-theme900 rounded-full flex items-center justify-center">
                          <span className="text-theme700 dark:text-theme300 font-semibold">
                            {index + 1}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-theme900 dark:text-white">
                            {movement.from} → {movement.to}
                          </h4>
                          <span className="text-sm text-theme600 dark:text-theme400">
                            {movement.timestamp.toLocaleDateString()} {movement.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <p className="text-theme700 dark:text-theme300">
                            <span className="font-medium">User:</span> {movement.user}
                          </p>
                          <p className="text-theme600 dark:text-theme400">
                            {movement.reason}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* QR Code & Quick Actions */}
          <div className="space-y-6">
            {/* QR Code Card */}
            <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-theme200 dark:border-theme700 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl font-poppinsSemiBold text-theme900 dark:text-white flex items-center gap-3">
                  <QrCode className="h-5 w-5 text-theme600" />
                  QR Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  {qrCodeUrl && (
                    <div className="w-48 h-48 mx-auto">
                      <img src={qrCodeUrl} alt="QR Code" className="w-full h-full border border-theme200 dark:border-theme700 rounded-lg" />
                    </div>
                  )}
                  <p className="text-sm text-theme600 dark:text-theme400">
                    Scan this code to navigate to this tool profile
                  </p>
                  <div className="space-y-3">
                    <Button
                      name="Print Label"
                      icon={<Printer className="h-4 w-4" />}
                      variant="secondary"
                      className="w-full"
                    />
                    <Button
                      name="Share QR Code"
                      icon={<ArrowLeft className="h-4 w-4" />}
                      className="w-full"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-theme200 dark:border-theme700 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-lg font-poppinsSemiBold text-theme900 dark:text-white">
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-theme600 dark:text-theme400 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Created
                    </span>
                    <span className="text-theme900 dark:text-white text-sm">
                      {tool.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-theme600 dark:text-theme400 flex items-center gap-2">
                      <History className="h-4 w-4" />
                      Last Moved
                    </span>
                    <span className="text-theme900 dark:text-white text-sm">
                      {tool.lastMoved.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-theme600 dark:text-theme400 flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Movements
                    </span>
                    <span className="text-theme900 dark:text-white text-sm">
                      {tool.movementHistory.length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
