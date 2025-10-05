import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  User, 
  Calendar,
  PenTool,
  Download,
  Eye,
  AlertCircle
} from 'lucide-react';

const ContractCompletion = () => {
  const { role, user } = useUser();
  const [contracts, setContracts] = useState([]);
  const [selectedContract, setSelectedContract] = useState(null);
  const [signature, setSignature] = useState('');
  const [isSigning, setIsSigning] = useState(false);

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockContracts = [
      {
        id: 1,
        title: "Tutor Agreement",
        version: "1.0.0",
        description: "Standard tutoring service agreement covering responsibilities, policies, and terms",
        audience: ["tutor"],
        uploadedAt: "2025-01-15",
        status: "pending", // pending, signed, expired
        deadline: "2025-02-15",
        fileUrl: "/contracts/tutor-agreement.pdf",
        sections: [
          "Service Responsibilities",
          "Payment Terms",
          "Cancellation Policy",
          "Code of Conduct",
          "Privacy Policy"
        ]
      },
      {
        id: 2,
        title: "Parent Services Agreement",
        version: "1.1.0",
        description: "Agreement for tutoring services between parents and TransparencED",
        audience: ["parent"],
        uploadedAt: "2025-01-10",
        status: "pending",
        deadline: "2025-02-10",
        fileUrl: "/contracts/parent-agreement.pdf",
        sections: [
          "Service Description",
          "Payment Schedule",
          "Cancellation Terms",
          "Student Responsibilities",
          "Privacy and Data Protection"
        ]
      }
    ];

    setContracts(mockContracts);
  }, []);

  const isAdmin = role === 'admin';
  const userContracts = contracts.filter(contract => 
    contract.audience.includes(role) || isAdmin
  );

  const handleContractClick = (contract) => {
    setSelectedContract(contract);
  };

  const handleSignature = (e) => {
    setSignature(e.target.value);
  };

  const handleSignContract = async (contractId) => {
    setIsSigning(true);
    
    // TODO: Implement with Supabase
    // This would typically:
    // 1. Validate signature
    // 2. Store signature in database
    // 3. Update contract status
    // 4. Send confirmation email
    // 5. Log the signing event
    
    setTimeout(() => {
      setContracts(contracts.map(contract => 
        contract.id === contractId 
          ? { ...contract, status: 'signed', signedAt: new Date().toISOString().split('T')[0] }
          : contract
      ));
      setIsSigning(false);
      setSelectedContract(null);
      setSignature('');
    }, 2000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'signed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'expired': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'signed': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'expired': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const ContractCard = ({ contract }) => {
    const isExpired = new Date(contract.deadline) < new Date();
    const status = isExpired && contract.status === 'pending' ? 'expired' : contract.status;
    
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
           onClick={() => handleContractClick(contract)}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <FileText className="h-6 w-6 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{contract.title}</h3>
              <p className="text-sm text-gray-600">Version {contract.version}</p>
              <p className="text-sm text-gray-500 mt-1">{contract.description}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${getStatusColor(status)}`}>
            {getStatusIcon(status)}
            <span className="ml-1 capitalize">{status}</span>
          </span>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              Deadline: {contract.deadline}
            </span>
            <span className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {contract.audience.join(', ')}
            </span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                // TODO: Open contract preview
              }}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 text-sm flex items-center"
            >
              <Eye className="h-4 w-4 mr-1" />
              Preview
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                // TODO: Download contract
              }}
              className="px-3 py-1 bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 text-sm flex items-center"
            >
              <Download className="h-4 w-4 mr-1" />
              Download
            </button>
          </div>
        </div>
        
        {isExpired && status === 'expired' && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700 text-sm">
              <AlertCircle className="h-4 w-4 inline mr-1" />
              This contract has expired. Please contact support.
            </p>
          </div>
        )}
      </div>
    );
  };

  const ContractModal = ({ contract, onClose }) => {
    if (!contract) return null;

    const isExpired = new Date(contract.deadline) < new Date();
    const canSign = contract.status === 'pending' && !isExpired && role !== 'admin';

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{contract.title}</h2>
                <p className="text-gray-600">Version {contract.version}</p>
              </div>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Contract Preview */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Contract Preview</h3>
                <div className="bg-gray-50 rounded-lg p-6 border-2 border-dashed border-gray-300">
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 text-center mb-4">{contract.description}</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Deadline:</strong> {contract.deadline}</p>
                    <p><strong>Status:</strong> <span className="capitalize">{contract.status}</span></p>
                    <p><strong>Audience:</strong> {contract.audience.join(', ')}</p>
                  </div>
                  <button className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center justify-center">
                    <Eye className="h-4 w-4 mr-2" />
                    View Full Contract
                  </button>
                </div>
              </div>
              
              {/* Contract Sections */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Contract Sections</h3>
                <div className="space-y-3">
                  {contract.sections.map((section, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{section}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Signature Section */}
            {canSign && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <PenTool className="h-5 w-5 mr-2" />
                  Digital Signature
                </h4>
                <p className="text-blue-700 text-sm mb-4">
                  By signing below, you agree to the terms and conditions outlined in this contract.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name (as signature)
                    </label>
                    <input
                      type="text"
                      value={signature}
                      onChange={handleSignature}
                      placeholder="Enter your full name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <button 
                    onClick={() => handleSignContract(contract.id)}
                    disabled={!signature.trim() || isSigning}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSigning ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Signing...
                      </>
                    ) : (
                      <>
                        <PenTool className="h-4 w-4 mr-2" />
                        Sign Contract
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {isExpired && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <h4 className="font-semibold text-red-900 mb-2 flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  Contract Expired
                </h4>
                <p className="text-red-700 text-sm">
                  This contract has passed its deadline. Please contact support for assistance.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Contract Management</h1>
          <p className="text-gray-600">
            Review and sign required contracts and agreements
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Contracts</p>
                <p className="text-2xl font-semibold text-gray-900">{userContracts.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Signed</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {userContracts.filter(c => c.status === 'signed').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {userContracts.filter(c => c.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contracts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userContracts.map(contract => (
            <ContractCard key={contract.id} contract={contract} />
          ))}
        </div>

        {/* Empty State */}
        {userContracts.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No contracts available</h3>
            <p className="text-gray-600">There are no contracts requiring your attention at this time.</p>
          </div>
        )}

        {/* Contract Modal */}
        {selectedContract && (
          <ContractModal 
            contract={selectedContract} 
            onClose={() => setSelectedContract(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default ContractCompletion;



