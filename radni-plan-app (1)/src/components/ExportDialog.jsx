import { useState } from "react";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card } from "./ui/card";
import { Download, FileText, Table, Calendar, Users, X } from "lucide-react";
import { exportMonthlyReportToPDF, exportMonthlyReportToCSV, generateMonthlyReportData } from "../utils/exportUtils";
import { getMonthNames } from "../utils/dateUtils";

export function ExportDialog({ isOpen, onClose, selectedYear, workers, schedule }) {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [exportFormat, setExportFormat] = useState("pdf");
  const [isExporting, setIsExporting] = useState(false);

  const months = getMonthNames().filter(month => month !== "Svi meseci");

  const handleExport = async () => {
    if (!selectedMonth) return;

    setIsExporting(true);
    
    try {
      const reportData = generateMonthlyReportData(
        selectedYear,
        selectedMonth,
        workers,
        schedule
      );

      if (exportFormat === "pdf") {
        await exportMonthlyReportToPDF(reportData);
      } else {
        exportMonthlyReportToCSV(reportData);
      }
      
      onClose();
    } catch (error) {
      console.error("Export failed:", error);
      alert("Dogodila se greška tokom exporta. Molimo pokušajte ponovo.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleClose = () => {
    if (!isExporting) {
      onClose();
      setSelectedMonth("");
      setExportFormat("pdf");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Download className="h-5 w-5 text-purple-600" />
              <h2 className="text-lg lg:text-xl font-bold text-gray-800">
                Export mesečnog pregleda
              </h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              disabled={isExporting}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Izaberite mesec i format za export mesečnog pregleda radnog vremena.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Month Selection */}
          <div className="space-y-2">
            <label className="font-medium text-gray-700">Mesec</label>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-full rounded-xl">
                <SelectValue placeholder="Izaberite mesec" />
              </SelectTrigger>
              <SelectContent>
                {months.map(month => (
                  <SelectItem key={month} value={month}>
                    {month} {selectedYear}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Format Selection */}
          <div className="space-y-2">
            <label className="font-medium text-gray-700">Format</label>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <Card 
                className={`p-4 cursor-pointer transition-all border-2 ${
                  exportFormat === "pdf" 
                    ? "border-purple-500 bg-purple-50" 
                    : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => setExportFormat("pdf")}
              >
                <div className="flex items-center gap-3">
                  <FileText className={`h-5 w-5 ${
                    exportFormat === "pdf" ? "text-purple-600" : "text-gray-500"
                  }`} />
                  <div>
                    <div className="font-medium">PDF</div>
                    <div className="text-sm text-gray-500">Formatiran pregled</div>
                  </div>
                </div>
              </Card>

              <Card 
                className={`p-4 cursor-pointer transition-all border-2 ${
                  exportFormat === "csv" 
                    ? "border-purple-500 bg-purple-50" 
                    : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => setExportFormat("csv")}
              >
                <div className="flex items-center gap-3">
                  <Table className={`h-5 w-5 ${
                    exportFormat === "csv" ? "text-purple-600" : "text-gray-500"
                  }`} />
                  <div>
                    <div className="font-medium">CSV</div>
                    <div className="text-sm text-gray-500">Excel tabela</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Preview Info */}
          {selectedMonth && (
            <Card className="p-4 bg-gray-50">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Period:</span>
                  <span>{selectedMonth} {selectedYear}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Radnici:</span>
                  <span>{workers.length}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Format:</span>
                  <span className="uppercase">{exportFormat}</span>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Actions */}
        <div className="p-6 border-t">
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleClose}
              disabled={isExporting}
              className="flex-1 rounded-xl h-10 lg:h-12"
            >
              Otkaži
            </Button>
            <Button 
              onClick={handleExport}
              disabled={!selectedMonth || isExporting}
              className="flex-1 lumino-gradient text-white rounded-xl h-10 lg:h-12 border-0 shadow-md"
            >
              {isExporting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span className="hidden lg:inline">Exportujem...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </div>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}