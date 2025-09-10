import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { getWeekDays, getWeekInfo } from './dateUtils';

/**
 * Get weeks that belong to a specific month  
 */
function getMonthWeeks(year, monthNumber) {
  const weeks = [];
  
  // Get first and last day of the month
  const firstDay = new Date(year, monthNumber - 1, 1);
  const lastDay = new Date(year, monthNumber, 0);
  
  // Find weeks that overlap with this month
  for (let week = 1; week <= 53; week++) {
    const weekInfo = getWeekInfo(year, week);
    const weekStart = weekInfo.startDate;
    const weekEnd = weekInfo.endDate;
    
    // Check if week overlaps with the month
    if (weekStart <= lastDay && weekEnd >= firstDay) {
      weeks.push(weekInfo);
    }
  }
  
  return weeks;
}

/**
 * Generate monthly report data
 */
export function generateMonthlyReportData(year, monthName, workers, schedule) {
  const monthNames = [
    "Januar", "Februar", "Mart", "April", "Maj", "Jun",
    "Jul", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"
  ];
  
  const monthNumber = monthNames.indexOf(monthName) + 1;
  
  return {
    year,
    month: monthName,
    monthNumber,
    workers,
    schedule
  };
}

/**
 * Export monthly report to PDF using jsPDF autotable
 */
export function exportMonthlyReportToPDF(data) {
  const { year, month, monthNumber, workers, schedule } = data;
  const weeks = getMonthWeeks(year, monthNumber);
  
  // Get all days in the month
  const allDays = [];
  weeks.forEach(week => {
    const weekDays = getWeekDays(year, week.weekNumber);
    weekDays.forEach(day => {
      if (day.getMonth() === monthNumber - 1) {
        allDays.push(day);
      }
    });
  });
  
  const uniqueDays = Array.from(new Set(allDays.map(d => d.getTime())))
    .map(time => new Date(time))
    .sort((a, b) => a.getTime() - b.getTime());

  // Create PDF
  const doc = new jsPDF('l', 'mm', 'a4'); // landscape orientation
  
  // Title
  doc.setFontSize(20);
  doc.setTextColor(124, 58, 237); // Lumino purple
  doc.text('Mesečni pregled radnog vremena', 20, 20);
  
  doc.setFontSize(16);
  doc.setTextColor(102, 102, 102);
  doc.text(`${month} ${year}`, 20, 30);
  
  // Prepare table data
  const headers = ['Radnik', ...uniqueDays.map(day => `${day.getDate()}.${day.getMonth() + 1}`)];
  
  const tableData = workers.map(worker => {
    const rowData = [worker.name];
    
    uniqueDays.forEach(day => {
      const dayWeekInfo = weeks.find(week => {
        const weekDays = getWeekDays(year, week.weekNumber);
        return weekDays.some(wd => 
          wd.getDate() === day.getDate() && 
          wd.getMonth() === day.getMonth() && 
          wd.getFullYear() === day.getFullYear()
        );
      });
      
      if (dayWeekInfo) {
        const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const dayKey = dayNames[day.getDay()];
        const dateKey = `${year}-W${dayWeekInfo.weekNumber}-${dayKey}`;
        const dayData = schedule[worker.id]?.[dateKey] || { status: 'work' };
        const status = dayData.status;
        
        let statusSymbol = '●'; // work
        if (status === 'vacation') statusSymbol = 'O';
        else if (status === 'sick') statusSymbol = 'B';
        else if (status === 'free-day') statusSymbol = 'S';
        else if (status === 'non-working') statusSymbol = 'N';
        
        rowData.push(statusSymbol);
      } else {
        rowData.push('●'); // default to work
      }
    });
    
    return rowData;
  });
  
  // Add table
  doc.autoTable({
    head: [headers],
    body: tableData,
    startY: 40,
    styles: {
      fontSize: 8,
      cellPadding: 2
    },
    headStyles: {
      fillColor: [139, 92, 246], // Lumino purple
      textColor: 255
    },
    alternateRowStyles: {
      fillColor: [249, 249, 249]
    },
    columnStyles: {
      0: { cellWidth: 40 } // Make first column wider for names
    }
  });
  
  // Add legend
  const finalY = doc.lastAutoTable.finalY + 20;
  doc.setFontSize(12);
  doc.setTextColor(51, 51, 51);
  doc.text('Legenda:', 20, finalY);
  
  doc.setFontSize(10);
  doc.text('● - Radni dan', 20, finalY + 8);
  doc.text('O - Odmor', 20, finalY + 16);
  doc.text('B - Bolovanje', 20, finalY + 24);
  doc.text('S - Slobodan dan', 20, finalY + 32);
  doc.text('N - Neradan dan', 20, finalY + 40);
  
  // Add statistics
  doc.text('Statistike:', 100, finalY);
  let statY = finalY + 8;
  workers.forEach(worker => {
    doc.text(`${worker.name}: Odmor ${worker.vacationDays.used}/${worker.vacationDays.total}, Slobodni ${worker.freeDays.used}/${worker.freeDays.total}, Bolovanje ${worker.sickDays}`, 100, statY);
    statY += 8;
  });
  
  // Add generation info
  doc.setFontSize(8);
  doc.setTextColor(102, 102, 102);
  doc.text(`Generisan: ${new Date().toLocaleDateString('sr-RS')} u ${new Date().toLocaleTimeString('sr-RS')}`, 20, doc.internal.pageSize.height - 10);
  
  // Save PDF
  const fileName = `mesecni_pregled_${month}_${year}.pdf`;
  doc.save(fileName);
}

/**
 * Export monthly report to Excel-like CSV
 */
export function exportMonthlyReportToCSV(data) {
  const { year, month, monthNumber, workers, schedule } = data;
  const weeks = getMonthWeeks(year, monthNumber);
  
  // Get all days in the month
  const allDays = [];
  weeks.forEach(week => {
    const weekDays = getWeekDays(year, week.weekNumber);
    weekDays.forEach(day => {
      if (day.getMonth() === monthNumber - 1) {
        allDays.push(day);
      }
    });
  });
  
  const uniqueDays = Array.from(new Set(allDays.map(d => d.getTime())))
    .map(time => new Date(time))
    .sort((a, b) => a.getTime() - b.getTime());
  
  // Create CSV content
  let csvContent = `Mesečni pregled radnog vremena - ${month} ${year}\n`;
  csvContent += `Generisan: ${new Date().toLocaleDateString('sr-RS')}\n\n`;
  
  // Header row
  csvContent += 'Radnik,Pozicija';
  uniqueDays.forEach(day => {
    csvContent += `,${day.getDate()}.${day.getMonth() + 1}`;
  });
  csvContent += ',Odmor (korišćeno/ukupno),Slobodni dani (korišćeno/ukupno),Bolovanje,Ukupno sati,Prosek po danu\n';
  
  // Data rows
  workers.forEach(worker => {
    csvContent += `${worker.name},${worker.position}`;
    
    uniqueDays.forEach(day => {
      // Find the week number for this day to construct the correct dateKey
      const dayWeekInfo = weeks.find(week => {
        const weekDays = getWeekDays(year, week.weekNumber);
        return weekDays.some(wd => 
          wd.getDate() === day.getDate() && 
          wd.getMonth() === day.getMonth() && 
          wd.getFullYear() === day.getFullYear()
        );
      });
      
      if (dayWeekInfo) {
        const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const dayKey = dayNames[day.getDay()];
        const dateKey = `${year}-W${dayWeekInfo.weekNumber}-${dayKey}`;
        const dayData = schedule[worker.id]?.[dateKey] || { status: 'work' };
        const status = dayData.status;
        let statusText = status === 'work' ? 'Radni dan' : status === 'vacation' ? 'Odmor' : status === 'sick' ? 'Bolovanje' : status === 'free-day' ? 'Slobodan dan' : 'Neradan dan';
        
        // Add working hours for work days 
        if (status === 'work') {
          const startTime = dayData.startTime || '07:00';
          const endTime = dayData.endTime || '15:00';
          statusText += ` (${startTime}-${endTime})`;
        }
        
        csvContent += `,${statusText}`;
      } else {
        // Fallback if week not found
        csvContent += `,Radni dan (07:00-15:00)`;
      }
    });
    
    // Calculate total working hours for this worker in the month
    let totalMinutes = 0;
    let workDays = 0;
    
    uniqueDays.forEach(day => {
      const dayWeekInfo = weeks.find(week => {
        const weekDays = getWeekDays(year, week.weekNumber);
        return weekDays.some(wd => 
          wd.getDate() === day.getDate() && 
          wd.getMonth() === day.getMonth() && 
          wd.getFullYear() === day.getFullYear()
        );
      });
      
      if (dayWeekInfo) {
        const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const dayKey = dayNames[day.getDay()];
        const dateKey = `${year}-W${dayWeekInfo.weekNumber}-${dayKey}`;
        const dayData = schedule[worker.id]?.[dateKey];
        
        if (dayData?.status === 'work') {
          const startTime = dayData.startTime || '07:00';
          const endTime = dayData.endTime || '15:00';
          const start = new Date(`2000-01-01T${startTime}`);
          const end = new Date(`2000-01-01T${endTime}`);
          const diffMs = end.getTime() - start.getTime();
          if (diffMs > 0) {
            totalMinutes += diffMs / (1000 * 60);
            workDays++;
          }
        }
      }
    });
    
    const totalHours = Math.floor(totalMinutes / 60);
    const remainingMinutes = Math.floor(totalMinutes % 60);
    const averageHoursPerDay = workDays > 0 ? (totalMinutes / workDays / 60).toFixed(1) : '0';
    
    csvContent += `,${worker.vacationDays.used}/${worker.vacationDays.total}`;
    csvContent += `,${worker.freeDays.used}/${worker.freeDays.total}`;
    csvContent += `,${worker.sickDays}`;
    csvContent += `,${totalHours}h ${remainingMinutes}m`;
    csvContent += `,${averageHoursPerDay}h`;
    csvContent += '\n';
  });
  
  // Download CSV
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `mesecni_pregled_${month}_${year}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}