import React,{useState,useEffect} from 'react'
import { Modal } from 'bootstrap';
import './AssignSupervisor.css'
import Header from './Header'
import SupervisorCard from './SupervisorCard'
import StudentCard from './StudentCard'
import RecentAssignments from './RecentAssignments'
import ConfirmModal from './ConfirmModal'
import SuccessToast from './SuccessToast'
import supervisorsData from './supervisorsData'
import studentsData from './studentsData'


  

  
const AssignSupervisor = () => {
    const [supervisors, setSupervisors] = useState(supervisorsData);
    const [students, setStudents] = useState(studentsData);
    const [filteredSupervisors, setFilteredSupervisors] = useState(supervisorsData);
    const [filteredStudents, setFilteredStudents] = useState(studentsData);

    // searching states
    const [selectedSupervisor, setSelectedSupervisor] = useState(null);
    const [selectedStudents, setSelectedStudents] = useState(new Set());
    const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
    const [searchStudent, setSearchStudent] = useState('');
    const [searchSupervisor, setSearchSupervisor] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('');
  

  

const handleStudentSearchChange = (e) => {
  setSearchStudent(e.target.value);
};

const handleSupervisorSearchChange = (e) => {
    setSearchSupervisor(e.target.value);
  };
  
const handleSelectAllStudents = (isChecked) => {
    if (isChecked) {
      const allStudentIds = students.map((s) => s.id);
      setSelectedStudents(new Set(allStudentIds));
    } else {
      setSelectedStudents(new Set());
    }
  };
  
  const handleAssignment = () => {
    if (!selectedSupervisor || selectedStudents.size === 0) {
      alert("Please select a supervisor and at least one student.");
      return;
    }
  
    assignStudents(); // 🔥 This does the actual assignment logic
    setToastVisible(true);
  };
  
  
const [toastVisible, setToastVisible] = useState(false);
const hideToast = () => setToastVisible(false);


    useEffect(() => {
      filterSupervisors(searchSupervisor, departmentFilter);
      filterStudents(searchStudent);
    }, [searchSupervisor, departmentFilter, showVerifiedOnly, searchStudent]);
  
    function filterSupervisors(searchTerm = '', department = '') {
      let filtered = [...supervisors];
      if (searchTerm) {
        filtered = filtered.filter(s =>
          s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      if (department) {
        filtered = filtered.filter(s => s.department === department);
      }
      setFilteredSupervisors(filtered);
    }
  
    function filterStudents(searchTerm = '') {
      let filtered = [...students];
      if (searchTerm) {
        filtered = filtered.filter(s =>
          s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.regNumber.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      if (showVerifiedOnly) {
        filtered = filtered.filter(s => s.verified);
      }
      setFilteredStudents(filtered);
    }
  
    

    function assignStudents() {
      if (!selectedSupervisor || selectedStudents.size === 0) return;
    
      const updatedSupervisors = supervisors.map(s =>
        s.id === selectedSupervisor.id
          ? {
              ...s,
              assignedStudents: Array.isArray(s.assignedStudents)
                ? [...s.assignedStudents, ...Array.from(selectedStudents)]
                : [...Array.from(selectedStudents)],
            }
          : s
      );
    
      setSupervisors(updatedSupervisors);
      setSelectedSupervisor(null);
      setSelectedStudents(new Set());
    }
    
  
    const handleSelectSupervisor = (id) => {
        const supervisor = supervisors.find(s => s.id === id);
        setSelectedSupervisor(supervisor);
      };
      
      const handleToggleVerified = () => {
        setShowVerifiedOnly(prev => !prev);
      };
      
      const handleStudentSelect = (id, isChecked) => {
        setSelectedStudents(prev => {
          const updated = new Set(prev);
          isChecked ? updated.add(id) : updated.delete(id);
          return updated;
        });
      };
      
      const handleConfirmAssign = () => {
        if (!selectedSupervisor || selectedStudents.size === 0) {
          alert("Please select a supervisor and at least one student.");
          return;
        }
      
        // Assign the students
        assignStudents();
      
        // Close the modal if it's open (Bootstrap-style)
        const modalElement = document.getElementById('confirmModal');
        const modalInstance = Modal.getInstance(modalElement);        
        if (modalInstance) modalInstance.hide();
      
        // Show a toast notification (not alert)
        setToastVisible(true); // This assumes you have a visible flag for your toast
      
        setTimeout(() => {
          setToastVisible(false);
        }, 3000);
        
        // Reset selection
        setSelectedSupervisor(null);
        setSelectedStudents(new Set());
      };
      

      const handleDepartmentFilterChange = (e) => {
        setDepartmentFilter(e.target.value)
      }
    

      function exportToCSV() {
        const headers = ['Supervisor', 'Student', 'Department', 'Date Assigned'];
        const rows = Array.from(selectedStudents).map(id => {
          const student = students.find(s => s.id === id);
          return [selectedSupervisor?.name, student.name, student.department, new Date().toLocaleDateString()];
        });
        const csvContent = 'data:text/csv;charset=utf-8,' 
          + [headers, ...rows].map(e => e.join(',')).join('\n');
          
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', 'assignments.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      
  return (
    <div className="container py-4">
    <Header
    exportToCSV={exportToCSV}
    />
  
    <div className="row">
      <div className="col-md-4 mb-4">
        <SupervisorCard
          supervisors={filteredSupervisors}
          selectedSupervisor={selectedSupervisor}
          onSelectSupervisor={handleSelectSupervisor}
          departmentFilter={departmentFilter}
          onDepartmentFilterChange={handleDepartmentFilterChange}
          searchQuery={searchSupervisor}
          onSearchChange={handleSupervisorSearchChange}
        />
      </div>
  
      <div className="col-md-8 mb-4">
        <StudentCard
          
          students={filteredStudents}
          showVerifiedOnly={showVerifiedOnly}
          onToggleVerified={handleToggleVerified}
          searchQuery={searchStudent}
          onSearchChange={handleStudentSearchChange}
          selectedStudents={selectedStudents}
          onStudentSelect={handleStudentSelect}
          onSelectAll={handleSelectAllStudents}
         onAssign={handleAssignment}

        />
      </div>
    </div>
  
    <RecentAssignments
      selectedSupervisor={selectedSupervisor}
      selectedStudents={selectedStudents}
      students={students}
    />
  
    <ConfirmModal
      selectedSupervisor={selectedSupervisor}
      selectedStudents={selectedStudents}
      students={students}
      onConfirm={handleConfirmAssign}
    />
  
    {/* <SuccessToast show={toastVisible} onClose={hideToast} /> */}

    {toastVisible && (
  <div className="toast-container position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1055 }}>
    <div className="toast show bg-success text-white" role="alert">
      <div className="d-flex">
        <div className="toast-body">
          Successfully assigned student(s) to supervisor!
        </div>
        <button
          type="button"
          className="btn-close btn-close-white me-2 m-auto"
          onClick={hideToast}
        ></button>
      </div>
    </div>
  </div>
)}

  </div>
  
  )
}

export default AssignSupervisor