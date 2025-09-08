// pages/Schools.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import Table from "../../components/Table/Table";
import { deleteSchoolById, getAllSchool } from "../../api/school/school";
import Spinner from "../../components/Spinner/Spinner";


const Schools = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate();

  const columns = [
    { header: "Registration Number", accessor: "registrationNumber" },
    { header: "School Name", accessor: "schoolName" },
    { header: "City", accessor: "city" },
    { header: "State", accessor: "state" },
    {
      header: "Status",
      accessor: "status",
    },

  ];

  const handleEdit = (school) => {
    console.log("Edit school:", school);
    navigate(`/dashboard/schools/edit_school/${school?.schoolId
      }`);
  };

  const handleDelete = async (school) => {
    // confirm delete or API call
    try {
      setLoading(true)
      const response = await deleteSchoolById(school?.schoolId);
      setData(response?.data?.data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
    }
  };



  const getAllSchools = async () => {
    try {
      setLoading(true)
      const response = await getAllSchool();
      const schools = response?.data?.data?.map((school) => ({
        ...school,
        status: school?.status ?? "Active", 
      }));
      setData(schools);
      setLoading(false)
    } catch (error) {
      setLoading(false)
    }

  }
  useEffect(() => {
    getAllSchools()
  }, [])



  return (
    <>
      {loading ? (<div className="flex justify-center h-screen items-center"><Spinner size="lg" color="blue" /></div>) : (<div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Schools</h2>
          <Button
            variant="primary"
            size="medium"
            onClick={() => navigate("/dashboard/schools/add")}
          >
            Add School
          </Button>
        </div>

        <Table
          columns={columns}
          data={data}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>)}
    </>
  );
};

export default Schools;
