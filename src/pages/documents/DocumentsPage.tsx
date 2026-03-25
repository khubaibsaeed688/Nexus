import React, { useRef, useState } from 'react';
import { FileText, Upload, Download, Trash2, Share2 } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

import SignatureCanvas from "react-signature-canvas";

type DocumentType = {
    id: number;
    name: string;
    type: string;
    size: string;
    lastModified: string;
    shared: boolean;
    file?: File;
};

const DocumentsPage: React.FC = () => {
    const [documents, setDocuments] = useState<DocumentType[]>([]);
    const [previewFile, setPreviewFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // 📤 Upload
    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const newDoc: DocumentType = {
            id: Date.now(),
            name: file.name,
            type: file.type.includes('pdf') ? 'PDF' : 'Document',
            size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
            lastModified: new Date().toISOString().split('T')[0],
            shared: false,
            file,
        };

        setDocuments(prev => [...prev, newDoc]);
    };

    // 🗑 Delete
    const handleDelete = (id: number) => {
        setDocuments(prev => prev.filter(doc => doc.id !== id));
    };

    // ⬇ Download
    const handleDownload = (file?: File) => {
        if (!file) return;
        const url = URL.createObjectURL(file);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.name;
        a.click();
    };

    // 🔄 Toggle Share
    const toggleShare = (id: number) => {
        setDocuments(prev =>
            prev.map(doc =>
                doc.id === id ? { ...doc, shared: !doc.shared } : doc
            )
        );
    };

    type DocumentStatus = "Draft" | "In Review" | "Signed";

    const sigRef = React.useRef<SignatureCanvas>(null);
    const [status, setStatus] = useState<DocumentStatus>("Draft");

    const clearSignature = () => {
        sigRef.current?.clear();
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
                    <p className="text-gray-600">Manage your startup's important files</p>
                </div>

                <Button
                    leftIcon={<Upload size={18} />}
                    onClick={() => fileInputRef.current?.click()}
                >
                    Upload Document
                </Button>

                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    ref={fileInputRef}
                    onChange={handleUpload}
                    className="hidden"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Storage */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <h2 className="text-lg font-medium text-gray-900">Storage</h2>
                    </CardHeader>
                    <CardBody>
                        <p className="text-sm text-gray-600">
                            Files uploaded: {documents.length}
                        </p>
                    </CardBody>
                    <CardBody className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Used</span>
                                <span className="font-medium text-gray-900">12.5 GB</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-primary-600 rounded-full" style={{ width: '65%' }}></div>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Available</span>
                                <span className="font-medium text-gray-900">7.5 GB</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-200">
                            <h3 className="text-sm font-medium text-gray-900 mb-2">Quick Access</h3>
                            <div className="space-y-2">
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
                                    Recent Files
                                </button>
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
                                    Shared with Me
                                </button>
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
                                    Starred
                                </button>
                                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
                                    Trash
                                </button>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                {/* Documents */}
                <div className="lg:col-span-3 space-y-4">
                    {/* Preview Section */}
                    {previewFile && (
                        <Card>
                            <CardHeader>
                                <h2 className="text-lg font-medium">Preview</h2>
                            </CardHeader>
                            <CardBody>
                                <embed
                                    src={URL.createObjectURL(previewFile)}
                                    type="application/pdf"
                                    width="100%"
                                    height="400px"
                                />
                            </CardBody>
                        </Card>
                    )}

                    <Card>
                        <CardHeader className="flex justify-between items-center">
                            <h2 className="text-lg font-medium text-gray-900">All Documents</h2>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">
                                    Sort by
                                </Button>
                                <Button variant="outline" size="sm">
                                    Filter
                                </Button>
                            </div>
                        </CardHeader>

                        <CardBody>
                            {documents.length === 0 ? (
                                <p className="text-gray-500 text-center py-6">
                                    No documents uploaded.
                                </p>
                            ) : (
                                <div className="space-y-2">
                                    {documents.map(doc => (
                                        <div
                                            key={doc.id}
                                            className="flex items-center p-4 hover:bg-gray-50 rounded-lg transition"
                                        >
                                            <div className="p-2 bg-primary-50 rounded-lg mr-4">
                                                <FileText size={24} className="text-primary-600" />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <h3
                                                        onClick={() =>
                                                            doc.file && setPreviewFile(doc.file)
                                                        }
                                                        className="text-sm font-medium text-gray-900 truncate cursor-pointer hover:underline"
                                                    >
                                                        {doc.name}
                                                    </h3>

                                                    {doc.shared && (
                                                        <Badge variant="secondary" size="sm">
                                                            Shared
                                                        </Badge>
                                                    )}
                                                </div>

                                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                                    <span>{doc.type}</span>
                                                    <span>{doc.size}</span>
                                                    <span>Modified {doc.lastModified}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 ml-4">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDownload(doc.file)}
                                                >
                                                    <Download size={18} />
                                                </Button>

                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => toggleShare(doc.id)}
                                                >
                                                    <Share2 size={18} />
                                                </Button>

                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-error-600"
                                                    onClick={() => handleDelete(doc.id)}
                                                >
                                                    <Trash2 size={18} />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardBody>
                    </Card>
                </div>
            </div>
                {/* Signature & Status Section */}
<Card className="mt-6">
  <CardHeader>
    <h2 className="text-lg font-semibold text-gray-900">
      E-Signature & Document Status
    </h2>
  </CardHeader>

  <CardBody className="space-y-6 flex flex-col lg:flex-row gap-6">
    
    {/* Signature Section */}
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-700">E-Signature</h3>

      <div className="border rounded-lg overflow-hidden shadow-sm">
        <SignatureCanvas
          ref={sigRef}
          penColor="black"
          canvasProps={{
            width: 500,
            height: 150,
            className: "w-full h-36 bg-white",
          }}
        />
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={clearSignature}
        className="mt-2"
      >
        Clear Signature
      </Button>
    </div>

    {/* Status Section */}
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Document Status
      </label>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as DocumentStatus)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
      >
        <option value="Draft">Draft</option>
        <option value="In Review">In Review</option>
        <option value="Signed">Signed</option>
      </select>

      <div className="mt-2">
        <span
          className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
            status === "Draft"
              ? "bg-gray-100 text-gray-800"
              : status === "In Review"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-green-100 text-green-800"
          }`}
        >
          {status}
        </span>
      </div>
    </div>

  </CardBody>
</Card>
        </div>
    );
};

export default DocumentsPage