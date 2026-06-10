import React, { useState } from 'react';
import { 
  DollarSign, 
  Plus, 
  Search, 
  FileText, 
  CheckCircle, 
  CreditCard, 
  Printer, 
  X,
  School
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { FeeTransaction } from '../context/AppContext';

export const StudentFeesDetails: React.FC = () => {
  const { students, transactions, collectFees } = useApp();

  const [showCollectModal, setShowCollectModal] = useState(false);
  const [selectedTxn, setSelectedTxn] = useState<FeeTransaction | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Collect fees form state
  const [paymentData, setPaymentData] = useState({
    studentId: '',
    amount: '',
    feeType: 'Tuition Fee' as FeeTransaction['feeType'],
    paymentMethod: 'UPI' as FeeTransaction['paymentMethod']
  });

  // Filters
  const [selectedFeeType, setSelectedFeeType] = useState('All');

  // Filtered transactions
  const filteredTransactions = transactions.filter(txn => {
    const studentName = txn.studentName.toLowerCase();
    const queryMatch = studentName.includes(searchQuery.toLowerCase()) || 
                      txn.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      txn.studentId.toLowerCase().includes(searchQuery.toLowerCase());
    const typeMatch = selectedFeeType === 'All' || txn.feeType === selectedFeeType;

    return queryMatch && typeMatch;
  });

  // Calculate high-level financial stats
  const totalFeesExpected = students.reduce((acc, s) => acc + s.feesTotal, 0);
  const totalFeesCollected = students.reduce((acc, s) => acc + s.feesPaid, 0);
  const totalOutstanding = totalFeesExpected - totalFeesCollected;
  const collectionPercentage = totalFeesExpected > 0 
    ? ((totalFeesCollected / totalFeesExpected) * 100).toFixed(1)
    : '0';

  // Get students who have outstanding balance
  const pendingStudents = students.filter(s => s.feesPaid < s.feesTotal);

  const handleCollectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentData.studentId || !paymentData.amount) {
      alert('Please fill out all fields.');
      return;
    }

    const amt = parseFloat(paymentData.amount);
    const targetStudent = students.find(s => s.id === paymentData.studentId);
    
    if (!targetStudent) return;

    const remainingBalance = targetStudent.feesTotal - targetStudent.feesPaid;
    if (amt > remainingBalance) {
      alert(`Payment of ₹${amt} exceeds the remaining balance of ₹${remainingBalance} for this student.`);
      return;
    }

    collectFees(paymentData.studentId, amt, paymentData.feeType, paymentData.paymentMethod);
    setShowCollectModal(false);
    
    // Reset form
    setPaymentData({
      studentId: '',
      amount: '',
      feeType: 'Tuition Fee',
      paymentMethod: 'UPI'
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 page-enter pb-8">
      
      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Expected Collection</span>
            <h4 className="text-xl font-extrabold text-slate-800">₹{totalFeesExpected.toLocaleString('en-IN')}</h4>
            <span className="text-[11px] text-slate-400">Total term fees</span>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Collected Fees</span>
            <h4 className="text-xl font-extrabold text-emerald-600">₹{totalFeesCollected.toLocaleString('en-IN')}</h4>
            <span className="text-[11px] text-emerald-600 font-semibold">{collectionPercentage}% collected</span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Outstanding Balance</span>
            <h4 className="text-xl font-extrabold text-rose-600 font-mono">₹{totalOutstanding.toLocaleString('en-IN')}</h4>
            <span className="text-[11px] text-slate-400">Receivable balances</span>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Transactions</span>
            <h4 className="text-xl font-extrabold text-slate-800">{transactions.length}</h4>
            <span className="text-[11px] text-slate-400">Invoices generated</span>
          </div>
          <div className="p-3 bg-slate-55 text-slate-600 rounded-xl">
            <FileText className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Control bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 max-w-2xl">
          {/* Search */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by student name or invoice number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none bg-slate-50/50"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.8" />
          </div>
          {/* Fee Type Filter */}
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-400" />
            <select
              value={selectedFeeType}
              onChange={(e) => setSelectedFeeType(e.target.value)}
              className="px-2.5 py-1.8 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
            >
              <option value="All">All Fee Types</option>
              <option value="Tuition Fee">Tuition Fee</option>
              <option value="Library Fee">Library Fee</option>
              <option value="Exam Fee">Exam Fee</option>
              <option value="Transport Fee">Transport Fee</option>
            </select>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setShowCollectModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/10 transition-all duration-200 self-end sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Collect Fees</span>
        </button>
      </div>

      {/* Transactions Ledger */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-800 text-sm">Recent Fee Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/30 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-4 px-6">Invoice No</th>
                <th className="py-4 px-6">Student</th>
                <th className="py-4 px-6">Fee Type</th>
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Method</th>
                <th className="py-4 px-6">Amount</th>
                <th className="py-4 px-6 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-6 font-semibold font-mono text-indigo-600">{txn.invoiceNumber}</td>
                    <td className="py-3.5 px-6">
                      <p className="font-semibold text-slate-850">{txn.studentName}</p>
                      <p className="text-[10px] text-slate-400">{txn.studentId}</p>
                    </td>
                    <td className="py-3.5 px-6">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-semibold">
                        {txn.feeType}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-slate-500 font-semibold">{txn.paymentDate}</td>
                    <td className="py-3.5 px-6 flex items-center gap-1.5 mt-2.5">
                      <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                      <span>{txn.paymentMethod}</span>
                    </td>
                    <td className="py-3.5 px-6 font-extrabold text-slate-850">₹{txn.amount.toLocaleString()}</td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        onClick={() => setSelectedTxn(txn)}
                        className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-semibold text-[10px] flex items-center gap-1 ml-auto transition-colors"
                      >
                        <FileText className="w-3.2 h-3.2" />
                        <span>Invoice</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <p className="font-semibold text-slate-500 text-sm">No transactions matched your filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Collect Fees Modal */}
      {showCollectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={() => setShowCollectModal(false)} />
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl z-55 animate-in zoom-in-95 duration-200">
            <div className="p-5 bg-gradient-to-r from-indigo-900 to-indigo-850 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Collect Term Fees</h3>
                <p className="text-[10px] text-indigo-200">Process student payments and generate invoices</p>
              </div>
              <button onClick={() => setShowCollectModal(false)} className="p-1.5 hover:bg-white/10 text-indigo-200 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCollectSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Select Student <span className="text-rose-500">*</span></label>
                <select
                  required
                  value={paymentData.studentId}
                  onChange={(e) => setPaymentData(prev => ({ ...prev, studentId: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 bg-slate-50"
                >
                  <option value="">-- Choose student (pending balance) --</option>
                  {pendingStudents.map(student => {
                    const balance = student.feesTotal - student.feesPaid;
                    return (
                      <option key={student.id} value={student.id}>
                        {student.firstName} {student.lastName} ({student.class} - Bal: ₹{balance})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Payment Amount (₹) <span className="text-rose-500">*</span></label>
                <div className="relative">
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="Enter amount"
                    value={paymentData.amount}
                    onChange={(e) => setPaymentData(prev => ({ ...prev, amount: e.target.value }))}
                    className="w-full pl-8 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <DollarSign className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.8" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Fee Type</label>
                  <select
                    value={paymentData.feeType}
                    onChange={(e) => setPaymentData(prev => ({ ...prev, feeType: e.target.value as FeeTransaction['feeType'] }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none bg-slate-50"
                  >
                    <option value="Tuition Fee">Tuition Fee</option>
                    <option value="Library Fee">Library Fee</option>
                    <option value="Exam Fee">Exam Fee</option>
                    <option value="Transport Fee">Transport Fee</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5">Payment Method</label>
                  <select
                    value={paymentData.paymentMethod}
                    onChange={(e) => setPaymentData(prev => ({ ...prev, paymentMethod: e.target.value as FeeTransaction['paymentMethod'] }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none bg-slate-50"
                  >
                    <option value="UPI">UPI / GPay</option>
                    <option value="Card">Credit/Debit Card</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCollectModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-650/10"
                >
                  Collect Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Invoice Viewer Modal */}
      {selectedTxn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setSelectedTxn(null)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl z-55 animate-in zoom-in-95 duration-200 print:shadow-none print:rounded-none print:w-full print:max-w-none print:absolute print:inset-0 print:max-h-none print:overflow-visible">
            
            {/* Modal actions (hidden in printing) */}
            <div className="px-6 py-4 bg-slate-900 text-slate-200 flex items-center justify-between print:hidden">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Payment Invoice Receipt</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.8 h-3.8" />
                  <span>Print Receipt</span>
                </button>
                <button 
                  onClick={() => setSelectedTxn(null)} 
                  className="p-1 hover:bg-slate-850 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Receipt layout */}
            <div className="p-8 space-y-8 print:p-0">
              
              {/* Receipt Header */}
              <div className="flex justify-between items-start border-b border-slate-200 pb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-600 text-white rounded-2xl">
                    <School className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight leading-none mb-1">Sri Satya School</h2>
                    <p className="text-xs text-slate-400 font-medium">Affiliated Education Center, Bangalore, India</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Phone: +91 80 2345 6789 | Email: billing@srisatya.edu</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="bg-emerald-50 text-emerald-700 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-100">
                    RECEIPT PAID
                  </span>
                  <p className="text-xs text-slate-400 mt-3 font-semibold uppercase">Invoice Number</p>
                  <p className="text-sm font-extrabold text-slate-800 font-mono leading-none">{selectedTxn.invoiceNumber}</p>
                </div>
              </div>

              {/* Bill Details */}
              <div className="grid grid-cols-2 gap-6 text-xs border-b border-slate-100 pb-6">
                <div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Billed To:</h4>
                  <p className="font-bold text-slate-850 text-sm leading-normal">{selectedTxn.studentName}</p>
                  <p className="text-slate-500 mt-0.5">Student ID: {selectedTxn.studentId}</p>
                  <p className="text-slate-500">Sri Satya School Enrolled Pupil</p>
                </div>
                <div className="text-right">
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Payment Credentials:</h4>
                  <p className="font-semibold text-slate-600">Date Paid: <span className="text-slate-850 font-bold">{selectedTxn.paymentDate}</span></p>
                  <p className="font-semibold text-slate-600">Method: <span className="text-slate-850 font-bold">{selectedTxn.paymentMethod}</span></p>
                  <p className="font-semibold text-slate-600">Transaction ID: <span className="text-slate-850 font-bold font-mono">{selectedTxn.id}</span></p>
                </div>
              </div>

              {/* Table Ledger items */}
              <div className="overflow-x-auto">
                <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2.5">Billing Breakdown</h4>
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider font-bold">
                      <th className="py-2.5">Item / Fee Type</th>
                      <th className="py-2.5 text-center">Qty</th>
                      <th className="py-2.5 text-right">Price</th>
                      <th className="py-2.5 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    <tr>
                      <td className="py-3 font-bold text-slate-800">
                        {selectedTxn.feeType} 
                        <span className="block text-[10px] text-slate-400 font-normal">Term fee billing collection cycle 2026</span>
                      </td>
                      <td className="py-3 text-center">1</td>
                      <td className="py-3 text-right">₹{selectedTxn.amount.toLocaleString()}</td>
                      <td className="py-3 text-right font-bold text-slate-850">₹{selectedTxn.amount.toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Totals Section */}
              <div className="border-t border-slate-200 pt-4 flex flex-col items-end text-xs space-y-2">
                <div className="w-64 flex justify-between text-slate-500 font-semibold">
                  <span>Subtotal</span>
                  <span>₹{selectedTxn.amount.toLocaleString()}</span>
                </div>
                <div className="w-64 flex justify-between text-slate-500 font-semibold">
                  <span>Tax (0.0%)</span>
                  <span>₹0</span>
                </div>
                <div className="w-64 flex justify-between border-t border-slate-250 pt-2 text-sm font-extrabold text-slate-850">
                  <span>Total Amount Paid</span>
                  <span>₹{selectedTxn.amount.toLocaleString()}</span>
                </div>
              </div>

              {/* Signatures & terms */}
              <div className="flex justify-between items-end border-t border-slate-150 pt-8 text-xs text-slate-400">
                <div>
                  <h4 className="font-bold text-slate-500 mb-1">Receipt Information & Terms</h4>
                  <p className="max-w-xs leading-normal">This is a system-generated invoice receipt. Fees once paid are non-refundable and subject to school board directives.</p>
                </div>
                <div className="text-center">
                  <div className="h-10 border-b border-slate-300 w-40 flex items-center justify-center font-serif text-slate-500 italic">
                    S. R. Murthy
                  </div>
                  <span className="font-semibold text-slate-500 block mt-1.5 uppercase text-[9px] tracking-wider">Authorized Signature</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
