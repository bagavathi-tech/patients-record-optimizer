import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import axios from "axios";
import PatientCard from "../components/PatientCard";

const Dashboard = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [lastRefresh, setLastRefresh] = useState("");

  const searchRef = useRef(null);
  const renderCount = useRef(0);
  const topRef = useRef(null);

  renderCount.current += 1;

  // ✅ Axios API Call
  const fetchPatients = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      setPatients(response.data);
      setLastRefresh(new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  useEffect(() => {
    fetchPatients();
    searchRef.current.focus();
  }, []);

  // ✅ useCallback
  const refreshPatients = useCallback(() => {
    fetchPatients();
  }, []);

  const handleSelect = useCallback((patient) => {
    setSelectedPatient(patient);
  }, []);

  // ✅ useMemo - Filter
  const filteredPatients = useMemo(() => {
    return patients.filter((patient) =>
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [patients, search]);

  const totalPatients = useMemo(() => {
    return filteredPatients.length;
  }, [filteredPatients]);

  const scrollToTop = () => {
    topRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={topRef} style={{ padding: "20px" }}>
      <h1>Healthcare Patient Dashboard</h1>

      {/* Section 1 */}
      <input
        ref={searchRef}
        type="text"
        placeholder="Search Patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={refreshPatients}>Refresh Patients</button>

      <p>Render Count: {renderCount.current}</p>
      <p>Last Refreshed: {lastRefresh}</p>

      {/* Section 2 */}
      <h3>Total Patients: {totalPatients}</h3>

      {/* Bonus Selected Patient */}
      {selectedPatient && (
        <div style={{ background: "#eee", padding: "10px", margin: "10px 0" }}>
          <h3>Selected Patient</h3>
          <p>{selectedPatient.name}</p>
        </div>
      )}

      {/* Section 3 */}
      {filteredPatients.map((patient) => (
        <PatientCard
          key={patient.id}
          patient={patient}
          handleSelect={handleSelect}
          search={search}  
        />
      ))}

      {/* Section 4 */}
      <button onClick={scrollToTop}>Scroll To Top</button>
    </div>
  );
};

export default Dashboard;