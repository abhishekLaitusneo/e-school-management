// pages/AddSchool.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Input from "../../components/Input/Input";
import { addSchool, getSchoolById, updateSchool } from "../../api/school/school";
import Spinner from '../../components/Spinner/Spinner'
import Select from "react-select";



const EditSchool = () => {
    const [loading, setLoading] = useState(false)
    const { id } = useParams()
    const navigate = useNavigate();
    const [form, setForm] = useState({
        schoolName: "",
        registrationNumber: "",
        affiliationBoard: "",
        yearOfEstablishment: "",
        schoolType: "",
        email: "",
        phoneNumber: "",
        website: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        country: "",
        pincode: "",
        adminName: "",
        adminEmail: "",
        adminPhoneNumber: "",
        status: "",
    });

    const statusOptions = [
        { value: "ACTIVE", label: "Active" },
        { value: "INACTIVE", label: "Inactive" },
    ];


    const getById = async () => {
        try {
            setLoading(true)
            const { data } = await getSchoolById(id)
            setForm({
                ...data,
                status: data?.status ?? "ACTIVE", // fallback if null
            });
            setLoading(false)

        } catch (error) {
            setLoading(true)
        }
    }

    useEffect(() => {
        getById()
    }, [])

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const response = await updateSchool(form, id)
            setLoading(false)
            navigate('/dashboard/schools')
        } catch (error) {
            console.log(error)
            setLoading(false)
        }


    };


    const handleStatusChange = (selectedOption) => {
        setForm({ ...form, status: selectedOption.value });
    };


    return (
        <>
            {loading ? (<Spinner size="lg" color="blue" />) : (<div className="">
                <div className="w-full max-w-3xl bg-white rounded-xl ">
                    {/* Header */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            Edit School
                        </h2>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                School Name
                            </label>
                            <Input
                                name="schoolName"
                                value={form.schoolName}
                                onChange={handleChange}
                                placeholder="Enter school name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Registration Number
                            </label>
                            <Input
                                name="registrationNumber"
                                value={form.registrationNumber}
                                onChange={handleChange}
                                placeholder="Enter registration number"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Affiliation Board
                            </label>
                            <Input
                                name="affiliationBoard"
                                value={form.affiliationBoard}
                                onChange={handleChange}
                                placeholder="e.g. CBSE, ICSE"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Year of Establishment
                            </label>
                            <Input
                                name="yearOfEstablishment"
                                type="number"
                                value={form.yearOfEstablishment}
                                onChange={handleChange}
                                placeholder="2012"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                School Type
                            </label>
                            <Input
                                name="schoolType"
                                value={form.schoolType}
                                onChange={handleChange}
                                placeholder="Private / Government"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <Input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="info@school.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone Number
                            </label>
                            <Input
                                name="phoneNumber"
                                value={form.phoneNumber}
                                onChange={handleChange}
                                placeholder="9001122334"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Website
                            </label>
                            <Input
                                name="website"
                                value={form.website}
                                onChange={handleChange}
                                placeholder="https://www.school.com"
                            />
                        </div>

                        {/* Address */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Address Line 1
                            </label>
                            <Input
                                name="addressLine1"
                                value={form.addressLine1}
                                onChange={handleChange}
                                placeholder="Street, Locality"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Address Line 2
                            </label>
                            <Input
                                name="addressLine2"
                                value={form.addressLine2}
                                onChange={handleChange}
                                placeholder="Landmark"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                City
                            </label>
                            <Input
                                name="city"
                                value={form.city}
                                onChange={handleChange}
                                placeholder="Ahmedabad"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                State
                            </label>
                            <Input
                                name="state"
                                value={form.state}
                                onChange={handleChange}
                                placeholder="Gujarat"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Country
                            </label>
                            <Input
                                name="country"
                                value={form.country}
                                onChange={handleChange}
                                placeholder="India"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Pincode
                            </label>
                            <Input
                                name="pincode"
                                value={form.pincode}
                                onChange={handleChange}
                                placeholder="380060"
                            />
                        </div>

                        {/* Admin Info */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Admin Name
                            </label>
                            <Input
                                name="adminName"
                                value={form.adminName}
                                onChange={handleChange}
                                placeholder="Arun Prakash"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Admin Email
                            </label>
                            <Input
                                name="adminEmail"
                                type="email"
                                value={form.adminEmail}
                                onChange={handleChange}
                                placeholder="admin@school.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Admin Phone Number
                            </label>
                            <Input
                                name="adminPhoneNumber"
                                value={form.adminPhoneNumber}
                                onChange={handleChange}
                                placeholder="9877001122"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Status
                            </label>
                            <Select
                                options={statusOptions}
                                value={statusOptions.find((option) => option.value === form.status)}
                                onChange={handleStatusChange}
                                placeholder="Select status"
                               
                            />
                        </div>

                        {/* Buttons */}
                        <div className="md:col-span-2 flex justify-end gap-3 pt-4 border-t border-gray-100">
                            <button
                                type="button"
                                // onClick={() => navigate("/dashboard/schools")}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>
                            <button
                                disabled={loading}
                                type="submit"
                                className="px-5 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition"
                            >
                                Edit School
                            </button>
                        </div>
                    </form>
                </div>
            </div>)}
        </>
    );
};

export default EditSchool;
