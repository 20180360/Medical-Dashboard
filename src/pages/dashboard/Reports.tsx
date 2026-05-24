import { useEffect, useMemo, useState } from "react";
import jsPDF from "jspdf";
import Pagination from "../../components/reports/Pagination";
import type { User } from "../../types/user";
import { fetchUsers } from "../../services/usersApi";
import ReportsTable from "../../components/reports/ReportsTable";
import ReportsFilters from "../../components/reports/ReportsFilters";
import ReportsStats from "../../components/reports/ReportsStats";
import UserModal from "../../components/reports/UserModal";
 

const Reports = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const [patientName, setPatientName] =
    useState("");

  const [gender, setGender] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [ageFrom, setAgeFrom] =
    useState("");

  const [ageTo, setAgeTo] =
    useState("");

  const [selectedUser, setSelectedUser] =
    useState<User | null>(null);

  const [currentPage, setCurrentPage] =
    useState(1);

  const usersPerPage = 5;

  useEffect(() => {
    const getUsers = async () => {
      try {
        setLoading(true);

        const data = await fetchUsers();

        setUsers(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  // FILTER
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const fullName =
        `${user.firstName} ${user.lastName}`.toLowerCase();

      const matchesName =
        fullName.includes(
          patientName.trim().toLowerCase()
        );

      const matchesGender =
        gender === ""
          ? true
          : user.gender === gender;

      const matchesMobile =
        mobile === ""
          ? true
          : user.phone.includes(mobile);

      const matchesAgeFrom =
        ageFrom === ""
          ? true
          : user.age >= Number(ageFrom);

      const matchesAgeTo =
        ageTo === ""
          ? true
          : user.age <= Number(ageTo);

      return (
        matchesName &&
        matchesGender &&
        matchesMobile &&
        matchesAgeFrom &&
        matchesAgeTo
      );
    });
  }, [
    users,
    patientName,
    gender,
    mobile,
    ageFrom,
    ageTo,
  ]);

  // PAGINATION
  const indexOfLast =
    currentPage * usersPerPage;

  const indexOfFirst =
    indexOfLast - usersPerPage;

  const currentUsers =
    filteredUsers.slice(
      indexOfFirst,
      indexOfLast
    );

  const totalPages = Math.ceil(
    filteredUsers.length / usersPerPage
  );

  // RESET
  const resetFilters = () => {
    setPatientName("");
    setGender("");
    setMobile("");
    setAgeFrom("");
    setAgeTo("");
    setCurrentPage(1);
  };

  // DOWNLOAD PDF
  const downloadReport = (user: User) => {
    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text(
      "Medical Report",
      20,
      20
    );

    doc.setFontSize(12);

    doc.text(
      `Patient Name: ${user.firstName} ${user.lastName}`,
      20,
      40
    );

    doc.text(
      `Age: ${user.age}`,
      20,
      55
    );

    doc.text(
      `Gender: ${user.gender}`,
      20,
      70
    );

    doc.text(
      `Email: ${user.email}`,
      20,
      85
    );

    doc.text(
      `Phone: ${user.phone}`,
      20,
      100
    );

    doc.save(
      `${user.firstName}-report.pdf`
    );
  };

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <ReportsFilters
        patientName={patientName}
        setPatientName={setPatientName}
        gender={gender}
        setGender={setGender}
        mobile={mobile}
        setMobile={setMobile}
        ageFrom={ageFrom}
        setAgeFrom={setAgeFrom}
        ageTo={ageTo}
        setAgeTo={setAgeTo}
        onReset={resetFilters}
        setCurrentPage={setCurrentPage}
      />

      <ReportsStats
        totalUsers={users.length}
        filteredUsers={filteredUsers.length}
        currentPage={currentPage}
      />

      <ReportsTable
        users={currentUsers}
        onView={setSelectedUser}
        onDownload={downloadReport}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
      setCurrentPage={setCurrentPage}

        
      />

      {selectedUser && (
        <UserModal
          user={selectedUser}
          onClose={() =>
            setSelectedUser(null)
          }
        />
      )}
    </div>
  );
};

export default Reports;