import React, { useState, useRef } from 'react';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Button } from '../../components/shared/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/shared/Card';
import { Scan, Printer, Download, Plus, QrCode, RefreshCw } from 'lucide-react';

interface ToolRegistrationForm {
  name: string;
  category: string;
  description: string;
  location: string;
  manufacturer: string;
  model: string;
}

interface GeneratedTool {
  uid: string;
  form: ToolRegistrationForm;
  qrCodeUrl: string;
  createdAt: Date;
}

export default function ToolRegistration() {
  const [formData, setFormData] = useState<ToolRegistrationForm>({
    name: '',
    category: '',
    description: '',
    location: '',
    manufacturer: '',
    model: ''
  });

  const [generatedTools, setGeneratedTools] = useState<GeneratedTool[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewMode, setPreviewMode] = useState<'qr' | 'barcode'>('qr');
  
  const printRef = useRef<HTMLDivElement>(null);

  const generateUniqueUID = (): string => {
    const timestamp = Date.now().toString(36);
    const randomId = Math.random().toString(36).substr(2, 9);
    return `TL-${timestamp.toUpperCase()}-${randomId.toUpperCase()}`;
  };

  const generateQRCode = async (uid: string): Promise<string> => {
    try {
      const canvas = document.createElement('canvas');
      await QRCode.toCanvas(canvas, uid, {
        width: 200,
        margin: 2,
        color: {
          dark: '#1f2937',
          light: '#ffffff'
        }
      });
      return canvas.toDataURL();
    } catch (error) {
      console.error('Error generating QR Code:', error);
      throw error;
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    try {
      const uid = generateUniqueUID();
      const qrCodeUrl = await generateQRCode(uid);
      
      const newTool: GeneratedTool = {
        uid,
        form: { ...formData },
        qrCodeUrl,
        createdAt: new Date()
      };

      setGeneratedTools(prev => [newTool, ...prev]);
      
      // Reset form
      setFormData({
        name: '',
        category: '',
        description: '',
        location: '',
        manufacturer: '',
        model: ''
      });

      // Auto-show print preview
      setPreviewMode('qr');
    } catch (error) {
      console.error('Error generating tool:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = async () => {
    if (!printRef.current) return;

    try {
      const canvas = await html2canvas(printRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 190;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('tool-label.pdf');
    } catch (error) {
      console.error('Error generatingPDF:', error);
    }
  };

  const handleScanRedirect = (uid: string) => {
    // In a real app, this would navigate to the tool profile
    window.open(`/tool-profile/${uid}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-theme50 via-theme100 to-white dark:from-theme950 dark:via-theme900 dark:to-gray-900">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-poppinsSemiBold text-theme900 dark:text-theme200 mb-2">
            Tool Registration
          </h1>
          <p className="text-theme700 dark:text-theme300 text-lg">
            Generate unique QR codes and labels for warehouse tools
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-theme200 dark:border-theme700 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-poppinsSemiBold text-theme900 dark:text-white flex items-center gap-3">
                <Plus className="h-6 w-6 text-theme600" />
                Register New Tool
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-theme700 dark:text-theme300 mb-2">
                      Tool Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border-theme200 dark:border-theme700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm text-theme900 dark:text-white placeholder-theme500 focus:outline-none focus:ring-2 focus:ring-theme500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter tool name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-theme700 dark:text-theme300 mb-2">
                      Category *
                    </label>
                    <select
                      required
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border-theme200 dark:border-theme700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm text-theme900 dark:text-white focus:outline-none focus:ring-2 focus:ring-theme500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select category</option>
                      <option value="hand-tools">Hand Tools</option>
                      <option value="power-tools">Power Tools</option>
                      <option value="safety-equipment">Safety Equipment</option>
                      <option value="measuring-tools">Measuring Tools</option>
                      <option value="cleaning-supplies">Cleaning Supplies</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-theme700 dark:text-theme300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border-theme200 dark:border-theme700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm text-theme900 dark:text-white placeholder-theme500 focus:outline-none focus:ring-2 focus:ring-theme500 focus:border-transparent transition-all duration-200 resize-none"
                    placeholder="Enter tool description"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-theme700 dark:text-theme300 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border-theme200 dark:border-theme700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm text-theme900 dark:text-white placeholder-theme500 focus:outline-none focus:ring-2 focus:ring-theme500 focus:border-transparent transition-all duration-200"
                      placeholder="Storage location"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-theme700 dark:text-theme300 mb-2">
                      Manufacturer
                    </label>
                    <input
                      type="text"
                      value={formData.manufacturer}
                      onChange={(e) => setFormData(prev => ({ ...prev, manufacturer: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border-theme200 dark:border-theme700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm text-theme900 dark:text-white placeholder-theme500 focus:outline-none focus:ring-2 focus:ring-theme500 focus:border-transparent transition-all duration-200"
                      placeholder="Manufacturer name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-theme700 dark:text-theme300 mb-2">
                    Model Number
                  </label>
                  <input
                    type="text"
                    value={formData.model}
                    onChange={(e) => setFormData(prev => ({ ...prev, model: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg border-theme200 dark:border-theme700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm text-theme900 dark:text-white placeholder-theme500 focus:outline-none focus:ring-2 focus:ring-theme500 focus:border-transparent transition-all duration-200"
                    placeholder="Model number"
                  />
                </div>

                <Button
                  name={isGenerating ? "Generating..." : "Generate QR Code"}
                  type="submit"
                  disabled={isGenerating || !formData.name || !formData.category}
                  icon={isGenerating ? <RefreshCw className="h-4 w-4 animate-spin" /> : <QrCode className="h-4 w-4" />}
                  className="w-full bg-gradient-to-r from-theme700 to-theme800 hover:from-theme800 hover:to-theme900"
                />
              </form>
            </CardContent>
          </Card>

          {/* Preview & Generated Tools Section */}
          <div className="space-y-6">
            {/* Preview Mode Toggle */}
            <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-theme200 dark:border-theme700 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl font-poppinsSemiBold text-theme900 dark:text-white flex items-center gap-3">
                  {/* Icon removed: Scanner is not defined. Add a valid icon if needed. */}
                  Print Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setPreviewMode('qr')}
                    className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                      previewMode === 'qr'
                        ? 'bg-theme600 text-white'
                        : 'bg-white/50 dark:bg-gray-900/50 text-theme700 dark:text-theme300'
                    }`}
                  >
                    QR Code
                  </button>
                  <button
                    onClick={() => setPreviewMode('barcode')}
                    className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                      previewMode === 'barcode'
                        ? 'bg-theme600 text-white'
                        : 'bg-white/50 dark:bg-gray-900/50 text-theme700 dark:text-theme300'
                    }`}
                  >
                    Barcode
                  </button>
                </div>

                {generatedTools.length > 0 && (
                  <div className="border border-theme200 dark:border-theme700 rounded-lg p-4 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm">
                    <div ref={printRef} className="print-preview">
                      <div className="text-center space-y-3">
                        <div className="w-32 h-32 mx-auto">
                          <img src={generatedTools[0].qrCodeUrl} alt="QR Code" className="w-full h-full" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-poppinsSemiBold text-lg text-theme900 dark:text-white">
                            {generatedTools[0].form.name}
                          </h3>
                          <p className="text-sm text-theme700 dark:text-theme300 font-mono">
                            {generatedTools[0].uid}
                          </p>
                          {generatedTools[0].form.category && (
                            <p className="text-sm text-theme600 dark:text-theme400">
                              Category: {generatedTools[0].form.category}
                            </p>
                          )}
                          <p className="text-xs text-theme500 dark:text-theme500">
                            Generated: {generatedTools[0].createdAt.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <Button
                        name="Export PDF"
                        onClick={handleExportPDF}
                        icon={<Download className="h-4 w-4" />}
                        variant="secondary"
                        className="flex-1"
                      />
                      <Button
                        name="Test Scan"
                        onClick={() => handleScanRedirect(generatedTools[0].uid)}
                        icon={<Scan className="h-4 w-4" />}
                        className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                      />
                    </div>
                  </div>
                )}

                {generatedTools.length === 0 && (
                  <div className="text-center py-8 text-theme500 dark:text-theme500">
                    <QrCode className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p>Generate a QR code to see preview</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Generated Tools */}
            {generatedTools.length > 0 && (
              <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-theme200 dark:border-theme700 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-xl font-poppinsSemiBold text-theme900 dark:text-white">
                    Recent Tools
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {generatedTools.map((tool, index) => (
                      <div
                        key={tool.uid}
                        className="flex items-center justify-between p-3 bg-white/50 dark:bg-gray-900/50 rounded-lg border border-theme200 dark:border-theme700 transition-all duration-200 hover:bg-white/70 dark:hover:bg-gray-900/70"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12">
                            <img src={tool.qrCodeUrl} alt="QR Code" className="w-full h-full rounded" />
                          </div>
                          <div>
                            <h4 className="font-medium text-theme900 dark:text-white">
                              {tool.form.name}
                            </h4>
                            <p className="text-xs text-theme600 dark:text-theme400 font-mono">
                              {tool.uid}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleScanRedirect(tool.uid)}
                            className="p-2 text-theme600 hover:text-theme700 dark:text-theme400 dark:hover:text-theme300 transition-colors"
                            title="Scan tool"
                          >
                            <Scan className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              const pdf = new jsPDF();
                              pdf.addImage(tool.qrCodeUrl, 'PNG', 10, 10, 50, 50);
                              pdf.setFontSize(16);
                              pdf.text(tool.form.name, 10, 80);
                              pdf.setFontSize(10);
                              pdf.text(tool.uid, 10, 88);
                              pdf.save(`${tool.form.name}-label.pdf`);
                            }}
                            className="p-2 text-theme600 hover:text-theme700 dark:text-theme400 dark:hover:text-theme300 transition-colors"
                            title="Export PDF"
                          >
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
